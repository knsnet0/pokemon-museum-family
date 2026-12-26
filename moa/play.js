// 교감 놀이터: 이 자료를 위해 새로 지은 바다 친구 "모아". 손·마우스·웹캠에 반응한다.
const PLAYS=[['look','같이 보기','고개나 손가락을 움직이면 모아가 따라 봐요.'],['pet','쓰다듬기','모아를 살살 문지르면 하트가 나와요.'],['tap','톡톡톡','모아를 세 번 톡톡 치면 모자에서 물이 쏟아져요.'],['snack','간식 주기','미역 경단을 끌어다 입에 넣어 주세요.'],['smile','함께 웃기','웹캠을 보고 활짝 웃으면 모아가 빙글 돌아요.'],['boo','까꿍','얼굴을 가렸다가 짠! 하고 보여 주세요.']];
function Play({cv,say,onDone}){
 const g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let W=0,H=0,back=null,run=0;
 const M={x:0,y:0,lx:0,ly:0},T={lx:0,ly:0};let P=[],act=null,at=0,level=0,down=null,taps=[],rub=0,wob=0,face=null,gone=0,smiled=0,lookSum=0,snack=null,lastT=0;
 const R=()=>Math.random(),now=()=>performance.now()/1000,sc=()=>Math.min(W/760,H/620,1.15);
 function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);back=document.createElement('canvas');back.width=cv.width;back.height=cv.height;scenery(back,'물');home()}
 const home=()=>{snack={x:W-Math.min(110,W*.16),y:H-80,held:false}};
 function add(k,x,y,n,sp=60){for(let i=0;i<(calm?Math.ceil(n/3):n);i++)P.push({k,x:x+(R()-.5)*sp,y:y+(R()-.5)*sp*.6,vx:(R()-.5)*90,vy:-40-R()*90,l:0,m:1.1+R()*.9,s:.7+R()*.8,a:R()*6})}
 const line={look:'모아가 같은 곳을 보고 있어요!',pet:'기분 좋아서 하트가 퐁퐁 나와요.',tap:'앗, 소라 모자에 담긴 물이 쏟아졌어요!',snack:'냠냠! 미역 경단을 제일 좋아해요.',smile:'모아도 따라 웃으며 빙글 돌아요.',boo:'까꿍! 모아가 깜짝 놀라 뛰었어요.'};
 function go(k){if(act&&now()-at<.5&&act!='look')return;act=k;at=now();const c=mouth();if(k=='pet')add('heart',c.x,c.y-110*sc(),9,150*sc());if(k=='snack')add('star',c.x,c.y,10);if(k=='smile')add('star',c.x,c.y-60*sc(),16,240*sc());if(k=='boo')add('bub',c.x,c.y,16,200*sc());say(line[k]);onDone(k)}
 const mouth=()=>({x:W/2+M.x,y:H*.5+M.y+18*sc()}),hit=(x,y)=>Math.hypot((x-W/2-M.x)/1.25,y-H*.5-M.y)<125*sc();
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.onpointerdown=e=>{const[x,y]=pos(e);try{cv.setPointerCapture(e.pointerId)}catch{}down={x,y,x0:x,y0:y,t:now(),mv:0,on:hit(x,y)};if(Math.hypot(x-snack.x,y-snack.y)<52){snack.held=true;down.on=false}else if(down.on)wob=1};
 cv.onpointermove=e=>{const[x,y]=pos(e);if(!face)aim((x-W/2)/(W/2),(y-H/2)/(H/2));if(!down)return;const d=Math.hypot(x-down.x,y-down.y);down.x=x;down.y=y;down.mv+=d;if(snack.held){snack.x=x;snack.y=y;const m=mouth();if(Math.hypot(x-m.x,y-m.y)<58*sc()){home();down=null;go('snack')}return}
  if(down.on&&hit(x,y)){rub+=d;if(rub>130){rub=0;go('pet')}}};
 cv.onpointerup=cv.onpointercancel=()=>{if(snack.held)home();else if(down?.on&&down.mv<12&&now()-down.t<.35){const t=now();taps=taps.filter(v=>t-v<1.6);taps.push(t);add('bub',down.x,down.y,2,20);if(taps.length>=3){taps=[];go('tap')}}down=null;rub=0};
 function aim(x,y){x=Math.max(-1,Math.min(1,x));y=Math.max(-1,Math.min(1,y));lookSum+=Math.abs(x-T.lx)+Math.abs(y-T.ly);T.lx=x;T.ly=y;if(lookSum>2.2){lookSum=-1e9;go('look')}}
 function see(f){const t=now();if(!f){if(face){gone=t;face=null}return}
  if(!face&&gone&&t-gone>.5&&t-gone<8)go('boo');gone=0;face=f;aim(f.yaw/22,-f.pitch/16);
  if(f.smile>.55){if(!smiled)smiled=t;else if(smiled>0&&t-smiled>.35){smiled=-1;go('smile')}}else if(f.smile<.3)smiled=0}
 const el=(x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
 function heart(x,y,s,c){g.fillStyle=c;g.beginPath();g.moveTo(x,y+s);g.bezierCurveTo(x-s*1.7,y-s*.2,x-s*.8,y-s*1.4,x,y-s*.4);g.bezierCurveTo(x+s*.8,y-s*1.4,x+s*1.7,y-s*.2,x,y+s);g.fill()}
 function star(x,y,s,c,a){g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const r=i%2?s*.45:s,q=a+i*Math.PI/5;g.lineTo(x+Math.cos(q)*r,y+Math.sin(q)*r)}g.fill()}
 function moa(t){const e=act?now()-at:9,k=act,s=sc(),br=calm?0:Math.sin(t*2)*.02,happy=k=='pet'&&e<2||k=='smile'&&e<2||k=='snack'&&e<1.8,shock=k=='boo'&&e<.9;
  g.save();g.translate(W/2+M.x,H*.5+M.y+(calm?0:Math.sin(t*1.4)*7));g.scale(s,s);
  if(k=='smile'&&e<1.2&&!calm)g.rotate(Math.PI*2*(1-Math.pow(1-e/1.2,3)));if(shock)g.translate(0,-Math.sin(e/.9*Math.PI)*70);if(wob>0)g.rotate(Math.sin(t*30)*wob*.06);
  g.rotate(M.lx*.13);g.scale(1+br,1-br);
  for(let j=0;j<2;j++)for(let i=0;i<9;i++){const x=-112+i*28,y=66-Math.pow((i-4)/4,2)*26+j*-13;el(x,y+(calm?0:Math.sin(t*3+i*.8+j)*5),21,19,j?'#ff9d84':'#ee6f5e')}
  for(const d of[-1,1]){g.save();g.translate(d*62+M.lx*12,-74);g.rotate(d*.45+M.lx*.35+(calm?0:Math.sin(t*2+d)*.08));el(0,-38,15,44,'#7cc38a');el(0,-38,6,32,'#c4e8a4');g.restore()}
  el(0,0,126,88,'#ffe08a');el(0,26,96,52,'#fff2c4');for(const[x,y,r]of[[-92,-22,7],[-78,-42,5],[88,-28,7],[74,-46,5],[101,-6,4]])el(x,y,r,r,'#f2b84b');
  const lx=M.lx*15,ly=M.ly*10;
  for(const d of[-1,1]){const x=d*42+lx,y=-10+ly;if(happy){g.strokeStyle='#4a3340';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(x,y+6,13,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{const bl=!calm&&t%4<.12?.1:1;el(x,y,shock?17:13,(shock?19:16)*bl,'#4a3340');el(x+M.lx*4-3,y-5+M.ly*3,4.5,4.5*bl,'#fff')}el(d*72+lx*.6,14+ly*.6,14,8,'#ffb09b')}
  g.fillStyle='#b8455a';g.beginPath();if(k=='snack'&&e<1.8)g.ellipse(lx,18+ly,10,4+Math.abs(Math.sin(e*12))*9,0,0,7);else if(shock||snack.held)g.ellipse(lx,20+ly,11,13,0,0,7);else{g.arc(lx,13+ly,happy?15:10,0,Math.PI)}g.fill();
  const pour=k=='tap'&&e<2.2?Math.sin(Math.min(1,e/.3)*Math.PI/2)*(e>1.8?(2.2-e)/.4:1):0;
  g.save();g.translate(M.lx*6,-84);g.rotate(-pour*1.1+M.lx*.08);for(const[y,a,b,c]of[[0,50,17,'#8d6bb8'],[-17,38,15,'#b291d6'],[-32,26,12,'#8d6bb8'],[-45,14,10,'#b291d6'],[-56,6,8,'#8d6bb8']])el(0,y,a,b,c);el(-22,4,15,8,'#5b3f86');g.restore();g.restore();
  if(k=='tap'&&e<1.9){level=Math.min(1,level+.02);const n=calm?2:9;for(let i=0;i<n;i++)P.push({k:'drop',x:W/2+M.x-(50+R()*45)*s,y:H*.5+M.y-(120-R()*30)*s,vx:-60-R()*260+(R()<.35?420:0),vy:-160-R()*160,l:0,m:1.8,s:.8+R(),a:0})}}
 function loop(id){if(id!==run)return;requestAnimationFrame(()=>loop(id));if(!W)return;const t=now(),dt=Math.min(.05,t-lastT);lastT=t;const q=1-Math.pow(.002,dt);M.lx+=(T.lx-M.lx)*q;M.ly+=(T.ly-M.ly)*q;M.x+=(T.lx*W*.2-M.x)*q*.7;M.y+=(T.ly*H*.1-M.y)*q*.7;wob=Math.max(0,wob-dt*2);if(!(act=='tap'&&t-at<1.9))level=Math.max(0,level-dt*.35);
  g.drawImage(back,0,0,W,H);moa(t);
  for(const p of P){p.l+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k=='drop')p.vy+=620*dt;const o=Math.max(0,1-p.l/p.m);g.globalAlpha=Math.min(1,o*2);if(p.k=='heart')heart(p.x,p.y,13*p.s,p.a>3?'#ff5f7e':'#ff9db0');else if(p.k=='star')star(p.x,p.y,13*p.s,p.a>3?'#ffd23f':'#fff3b0',p.l*2+p.a);else if(p.k=='drop')el(p.x,p.y,5*p.s,8*p.s,'#d5f6ff');else{g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.arc(p.x,p.y,9*p.s,0,7);g.stroke()}}g.globalAlpha=1;P=P.filter(p=>p.l<p.m&&p.y<H+20).slice(-420);
  if(level>.01){g.fillStyle='#8fdcf2bb';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,H-level*H*.26+Math.sin(x*.02+t*5)*9*level);g.lineTo(W+20,H);g.fill()}
  const b=snack;el(b.x,b.y+30,46,12,'#fffaf0');el(b.x-14,b.y,22,21,'#2f7d57');el(b.x+15,b.y+4,20,19,'#3f9668');el(b.x,b.y-15,19,18,'#58b07c');g.fillStyle='#fffaf0';for(const[x,y]of[[-18,-4],[12,2],[2,-20],[-6,8]])g.fillRect(b.x+x,b.y+y,5,3)}
 return{go,see,size,start(){size();P=[];act=null;level=0;lookSum=0;gone=0;face=null;lastT=now();loop(++run)},stop(){run++;face=null}}}
