// 웹캠으로 고개 방향 읽기. 카메라 영상은 이 브라우저 안에서만 쓰고 저장하거나 보내지 않는다.
// 옆을 보면 onTurn(+1 오른쪽 / -1 왼쪽), 정면을 잠깐 보면 onLook(), 상태가 바뀌면 onState(이름, 고개각도)
const GAZE_LIB='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/';
const GAZE_MODEL='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
const GAZE={turn:16,back:9,hold:220,again:1300,stare:700}; // 각도(도), 시간(ms)
function Gaze({video,onTurn,onLook,onState,busy,onFace=()=>{}}){
 let run=0,stream=null,lm=null,base=null,bp=0,pitch=0,smile=0,buf=[],yaw=0,side=0,since=0,fired=0,front=0,looked=false,lastSeen=0,on=false;
 const reset=()=>{base=null;buf=[];side=0;front=0;looked=false};
 function why(e){const n=e&&e.name;
  if(n=='NotAllowedError'||n=='SecurityError')return '카메라가 막혀 있어요. 주소창의 카메라 표시를 눌러 허용한 뒤 다시 켜 주세요. 그래도 안 되면 컴퓨터 설정의 개인정보 보호에서 카메라를 허용해 주세요.';
  if(n=='NotFoundError'||n=='OverconstrainedError')return '연결된 웹캠을 찾지 못했어요. 웹캠을 꽂고 다시 켜 주세요.';
  if(n=='NotReadableError'||n=='AbortError')return '다른 프로그램이 웹캠을 쓰고 있어요. 화상회의 앱을 끄고 다시 켜 주세요.';
  if(n=='NoCam')return '이 브라우저에서는 웹캠을 쓸 수 없어요. 크롬이나 엣지로 열어 주세요.';
  return '얼굴 인식 준비물을 내려받지 못했어요. 인터넷 연결을 확인하고 다시 켜 주세요.'}
 async function start(){
  if(on)return;on=true;const me=++run;reset();onState('load');
  try{
   if(!navigator.mediaDevices?.getUserMedia)throw{name:'NoCam'};
   const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{width:{ideal:640},height:{ideal:480},facingMode:'user'}});
   if(me!==run){s.getTracks().forEach(t=>t.stop());return}
   stream=s;s.getVideoTracks()[0].onended=()=>{if(me===run){stop();onState('error','웹캠 연결이 끊겼어요. 다시 꽂고 켜 주세요.')}};
   video.srcObject=s;await video.play();
   if(!lm){const v=await import(GAZE_LIB+'vision_bundle.mjs'),f=await v.FilesetResolver.forVisionTasks(GAZE_LIB+'wasm');
    const made=await v.FaceLandmarker.createFromOptions(f,{baseOptions:{modelAssetPath:GAZE_MODEL,delegate:'CPU'},runningMode:'VIDEO',numFaces:1,outputFacialTransformationMatrixes:true,outputFaceBlendshapes:true});
    if(lm)made.close();else lm=made}
   if(me!==run)return;
   onState('set');lastSeen=performance.now();tick(me,-1)
  }catch(e){if(me!==run)return;console.warn(e);stop();onState('error',why(e))}}
 function tick(me,vt){if(me!==run)return;const now=performance.now();
  if(!document.hidden&&video.readyState>1&&video.currentTime!==vt){vt=video.currentTime;
   let r=null;try{r=lm.detectForVideo(video,now)}catch(e){console.warn(e)}
   const m=r?.facialTransformationMatrixes?.[0]?.data;
   if(m){lastSeen=now;const c=r.faceBlendshapes?.[0]?.categories||[],v=n=>c.find(x=>x.categoryName==n)?.score||0;smile=(v('mouthSmileLeft')+v('mouthSmileRight'))/2;pitch=Math.atan2(m[9],m[10])*180/Math.PI;read(-Math.atan2(m[8],m[10])*180/Math.PI,now)}
   else if(now-lastSeen>800){side=0;front=0;looked=false;onState('none',0)}
   if(!m&&now-lastSeen>250)onFace(null)}
  setTimeout(tick,60,me,vt)}
 function read(raw,now){
  if(base===null){buf.push(raw);const last=buf.slice(-12);
   if(last.length==12&&Math.max(...last)-Math.min(...last)<7){base=last.reduce((a,b)=>a+b)/12;bp=pitch;yaw=0}
   return onState('set',0)}
  yaw+=(raw-base-yaw)*.5;onFace({yaw,pitch:pitch-bp,smile});
  if(busy()){side=0;front=0;return onState('wait',yaw)}
  const s=yaw>GAZE.turn?1:yaw<-GAZE.turn?-1:Math.abs(yaw)<GAZE.back?0:side;
  if(s!==side){side=s;since=now;fired=0;if(s)looked=false;else front=now}
  if(side){if(!fired&&now-since>GAZE.hold||fired&&now-fired>GAZE.again){fired=now;onTurn(side)}}
  else{front=front||now;if(!looked&&now-front>GAZE.stare){looked=true;onLook()}}
  onState(side>0?'right':side<0?'left':'front',yaw)}
 function stop(){run++;on=false;stream?.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;reset()}
 return{start,stop,reset,again(){looked=false;front=0},get on(){return on}}}
