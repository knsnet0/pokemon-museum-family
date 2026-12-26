// 모아 놀이터의 바다 배경
const TYPES={물:{c:'#2b83c6',sky:['#0f5f96','#8fdcea'],hills:['#4fb3d3','#2783b4','#125684'],shape:'wave',amb:'bubble'}};
const TAU=Math.PI*2,R=(i,k=1)=>{const s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)},cl=v=>Math.max(0,Math.min(1,v)),fade=t=>Math.min(1,t*6,(1-t)*5);
function scenery(cv,type){const g=cv.getContext('2d'),W=cv.width,H=cv.height,T=TYPES[type],s=g.createLinearGradient(0,0,0,H*.8);s.addColorStop(0,T.sky[0]);s.addColorStop(1,T.sky[1]);g.fillStyle=s;g.fillRect(0,0,W,H);
 const dark=['악','고스트','에스퍼'].includes(type);
 if(dark)for(let i=0;i<90;i++){g.globalAlpha=.3+R(i,3)*.7;g.fillStyle='#fff6d8';g.beginPath();g.arc(R(i)*W,R(i,2)*H*.55,.8+R(i,4)*2.2,0,TAU);g.fill()}
 g.globalAlpha=type=='물'?.25:.9;g.fillStyle=dark?'#fbeec1':'#fff8df';g.beginPath();g.arc(W*.8,H*.2,H*.075,0,TAU);g.fill();
 g.globalAlpha=dark?.12:.5;g.fillStyle='#fff';for(let i=0;i<7;i++){const x=R(i,8)*W,y=H*(.1+R(i,9)*.28),r=H*.03;for(let j=0;j<4;j++){g.beginPath();g.ellipse(x+j*r*1.2,y-(j%2)*r*.5,r*1.4,r*.75,0,0,TAU);g.fill()}}
 g.globalAlpha=1;T.hills.forEach((c,l)=>{const b=H*(.5+l*.11),a=H*(.13-l*.02);g.fillStyle=c;g.beginPath();g.moveTo(0,H);const n=T.shape=='round'||T.shape=='wave'?80:9+l*3;
  for(let i=0;i<=n;i++){const u=i/n,x=u*W;let y;
   if(T.shape=='round')y=b-a*(Math.sin(u*7+l*2)+Math.sin(u*13+l*5)*.5)*.6;
   else if(T.shape=='wave')y=b-a*.35*Math.abs(Math.sin(u*18+l*1.1))-a*.3*Math.sin(u*4+l);
   else if(T.shape=='peak')y=b-(i%2?a*(.7+R(i,l+5)):-a*.35);
   else{y=b-a*(R(i,l+7)*1.4-.3);g.lineTo(x-W/n*.12,y);g.lineTo(x+W/n*.8,y);continue}
   g.lineTo(x,y)}
  g.lineTo(W,H);g.fill();
  if(T.shape=='peak'&&l==0){g.fillStyle='#ffffff'+(type=='얼음'?'dd':'44');for(let i=1;i<=n;i+=2){const x=i/n*W,y=b-a*(.7+R(i,5)),d=a*.4;g.beginPath();g.moveTo(x,y);g.lineTo(x-d*.75,y+d);g.lineTo(x-d*.2,y+d*.72);g.lineTo(x+d*.15,y+d*1.05);g.lineTo(x+d*.75,y+d);g.fill()}}});
 // 앞쪽 소품
 for(let i=0;i<16;i++){const x=(i+R(i,11)*.8)/16*W,y=H*(.8+R(i,12)*.06),z=H*(.06+R(i,13)*.07);g.fillStyle=T.hills[2];
  if(type=='풀'||type=='노말'){g.fillStyle='#4a3524';g.fillRect(x-z*.06,y-z,z*.12,z*1.2);g.fillStyle=type=='풀'?'#1f6b3d':'#8a7440';for(const[a,b,r]of[[0,-1.3,.5],[-.35,-1,.38],[.35,-1,.4]]){g.beginPath();g.arc(x+a*z,y+b*z,r*z,0,TAU);g.fill()}}
  else if(type=='물'){g.strokeStyle=i%2?'#1c7b74':'#d8697a';g.lineWidth=z*.14;g.lineCap='round';for(let k=-1;k<2;k++){g.beginPath();g.moveTo(x+k*z*.2,y+z);g.quadraticCurveTo(x+k*z*.9,y,x+k*z*.4,y-z*.9);g.stroke()}}
  else if(type=='얼음'||type=='에스퍼'||type=='드래곤'){g.fillStyle=type=='얼음'?'#e9fbff':type=='에스퍼'?'#f2a5cf':'#a9c4ff';g.globalAlpha=.8;for(let k=-1;k<2;k++){g.beginPath();g.moveTo(x+k*z*.25-z*.13,y+z*.6);g.lineTo(x+k*z*.4,y-z*(k?.5:1.1));g.lineTo(x+k*z*.25+z*.13,y+z*.6);g.fill()}g.globalAlpha=1}
  else if(type=='불꽃'){g.beginPath();g.moveTo(x-z,y+z);g.lineTo(x-z*.3,y-z*.5);g.lineTo(x+z*.3,y-z*.5);g.lineTo(x+z,y+z);g.fill();g.fillStyle='#ffb03a';g.beginPath();g.ellipse(x,y-z*.5,z*.3,z*.09,0,0,TAU);g.fill()}
  else if(type=='강철'||type=='전기'){g.fillRect(x-z*.09,y-z*1.3,z*.18,z*2);g.fillRect(x-z*.5,y-z*1.1,z,z*.09);g.fillStyle='#ffd94d';g.beginPath();g.arc(x,y-z*1.4,z*.15,0,TAU);g.fill()}
  else{g.beginPath();g.ellipse(x,y+z*.4,z*(.5+R(i,14)*.5),z*.8,0,0,TAU);g.fill();g.fillStyle='#ffffff18';g.beginPath();g.ellipse(x-z*.15,y+z*.1,z*.25,z*.3,0,0,TAU);g.fill()}}}
