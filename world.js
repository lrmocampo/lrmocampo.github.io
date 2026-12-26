/* One cloud of light, many shapes. Points fly from the map of the Philippines into each project as the visitor scrolls.
   Map shapes use the real speed data in map-data.js. The other shapes are drawings of the idea, not project data. */
(function(){
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement;
const N=innerWidth<821?9000:19000,D=window.PH,TAU=Math.PI*2;
let sd=7;const R=()=>((sd=(sd*16807)%2147483647)-1)/2147483646,seed=n=>{sd=n};
const BLUE=[.16,.5,1],SKY=[.42,.77,1],WHITE=[1,1,1],AMBER=[1,.6,.05],RED=[1,.32,.12],GREEN=[.2,.85,.42],DIM=[.2,.2,.23];
const ramp=t=>{const S=[[0,.12,.25,.68],[.38,.18,.42,1],[.7,.42,.77,1],[1,1,1,1]];t=Math.max(0,Math.min(1,t));let i=1;while(i<3&&t>S[i][0])i++;const a=S[i-1],b=S[i],k=(t-a[0])/(b[0]-a[0]);return[1,2,3].map(n=>a[n]+(b[n]-a[n])*k)};
const make=f=>{const p=new Float32Array(N*4),c=new Float32Array(N*3);for(let i=0;i<N;i++){const[x,y,z,k,m=1,w=0]=f(i);p.set([x,y,z,w],i*4);c.set([k[0]*m,k[1]*m,k[2]*m],i*3)}return{p,c}};
let land;const cen=[];
function towns(){if(land)return land;const g=document.createElement('canvas').getContext('2d'),a=[];const step=innerWidth<821?9:6.2;
 D.shapes.forEach((rs,t)=>{const P=new Path2D();let x0=1e9,y0=1e9,x1=0,y1=0;rs.forEach(r=>{let x=r[0],y=r[1];for(let i=0;i<r.length;i+=2){if(i){x+=r[i];y+=r[i+1];P.lineTo(x,y)}else P.moveTo(x,y);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}P.closePath()});
  cen[t]=[(x0+x1)/2,(y0+y1)/2];a.push([t,...cen[t]]);for(let y=Math.ceil(y0/step)*step;y<=y1;y+=step)for(let x=Math.ceil(x0/step)*step;x<=x1;x+=step)if(g.isPointInPath(P,x,y))a.push([t,x,y])});
 seed(3);for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return land=a}
const map=(year,fix)=>()=>{const L=towns(),v=D.mobile.years[year],top=D.stats.mobile.top.map(r=>r[0]),mid=top.map(t=>{const q=L.find(l=>l[0]===t);return[q[1],q[2]]});seed(5);
 return make(i=>{const l=L[i%L.length],s=v[l[0]]/100,j=i<L.length?0:3;let x=(l[1]+(R()-.5)*j-637)/1130,y=-(l[2]+(R()-.5)*j-1100)/1130,u=R(),h=Math.min(1.35,s)*.34;
  if(fix&&i%15===0){const m=mid[Math.floor(i/15)%10],a=R()*TAU,r=Math.sqrt(R())*.011;return[(m[0]-637)/1130+Math.cos(a)*r,-(m[1]-1100)/1130+Math.sin(a)*r,R()*.62,AMBER,1.5]}
  return[x,y,s?h*(i%3?1:u):0,s?ramp(s):DIM,fix?.42:s?.85:.95,s*(i%3?1:u)]})};
const box=(cx,cy,cz,w,h,d)=>{const a=[h*d,w*d,w*h],t=R()*(a[0]+a[1]+a[2]),s=R()<.5?-.5:.5,u=R()-.5,v=R()-.5;return t<a[0]?[cx+s*w,cy+u*h,cz+v*d]:t<a[0]+a[1]?[cx+u*w,cy+s*h,cz+v*d]:[cx+u*w,cy+v*h,cz+s*d]};
const words=(l1,l2)=>{const g=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),two=l2&&tall(),W=1500,H=two?760:420;g.canvas.width=W;g.canvas.height=H;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic';
 const L=two?[l1,l2]:[l2?l1+' '+l2:l1];let fs=400;const F=()=>g.font='700 '+fs+'px Inter,-apple-system,"Segoe UI",sans-serif';F();const w=Math.max(...L.map(t=>g.measureText(t).width));fs=Math.min(two?340:360,400*1440/w);F();const w2=Math.max(...L.map(t=>g.measureText(t).width));L.forEach((t,i)=>g.fillText(t,W/2,two?300+i*fs*.98:310));
 const D=g.getImageData(0,0,W,H).data,px=[];for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(D[(y*W+x)*4+3]>128)px.push([x,y]);seed(44);
 return make(()=>{const[x,y]=px[Math.floor(R()*px.length)],f=R();const u=(x-W/2)/w2+.5,z=f<.62?.075:-.075+R()*.15;return[(x+R()*2-W/2)/w2*2,-(y+R()*2-H/2+(two?20:-20))/w2*2,z,ramp(.34+u*.5+(R()-.5)*.24),f<.62?.78:.3]})};
const tall=()=>innerWidth<821||innerWidth/innerHeight<1.05;
const SHAPES={
 name:()=>words('Lance','Ocampo'),hello:()=>words('Say hi'),
 dust(){seed(40);return make(()=>[(R()-.5)*5,(R()-.5)*3.4,(R()-.5)*3,BLUE,.3])},
 map19:map(2019),map26:map(2026),fix:map(2026,1),
 bpi(){seed(9);return make(i=>{const c=Math.floor(R()*46),x=c/45,risk=Math.exp(-(((x-.72)/.1)**2))*.42,ok=Math.exp(-(((x-.32)/.14)**2)),h=ok+risk,y=Math.floor(R()*h*26)/26,z=Math.floor(R()*9)/9-.44;return[(x-.5)*1.75,y*1.15-.5,z*.62,x>.58?AMBER:BLUE,x>.58?1.1:.8,x>.58?1:0]})},
 nap(){seed(12);const S=[[-.66,9,BLUE],[0,9,AMBER],[.66,9,GREEN]],w=S.map(s=>s[1]**3),W=w[0]+w[1]+w[2];return make(()=>{let t=R()*W,k=0;while(t>w[k]){t-=w[k];k++}const[x,n,c]=S[k],q=()=>(Math.floor(R()*n)-(n-1)/2)*.056;const j=()=>(R()-.5)*.014;return[x+q()+j(),q()+j(),q()+j(),c,.72,1]})},
 nexus(){seed(15);const W=[1.75,1.4,1.14,.64,.47,.46,.41,.4],T=W.reduce((a,b)=>a+b);return make(()=>{let t=R()*T,k=0;while(t>W[k]){t-=W[k];k++}const p=box(-.87+W[k]/2,.72-k*.205,0,W[k],.12,.3);return[...p,k<3?RED:SKY,k<3?1.1:.5,k<3?0:1]})},
 sentinel(){seed(18);const n=Math.floor(Math.sqrt(N*1.7)),m=Math.ceil(N/n);return make(i=>{const x=(i%n)/n,z=Math.floor(i/n)/m-.5,d=Math.max(0,x-.56);const y=.34+Math.sin(x*34+z*5)*.022*(1+3*d)+Math.sin(z*17+x*9)*.02-(d*d*5.6);return[(x-.5)*2,Math.max(-.95,y),z*1.05,d>.13?RED:d>0?AMBER:SKY,d>.13?1.05:.7,d*d*5.6]})},
 poultrify(){seed(21);return make(i=>{const arm=i%5,u=R()**.7,a=arm/5*TAU+u*5.2+(R()-.5)*.32,r=.1+u*.86;return[Math.cos(a)*r,(R()-.5)*.12*(1.3-u)+.36*(1-u)**2-.1+Math.sin(u*9)*.03,Math.sin(a)*r,u<.3?WHITE:u<.65?SKY:BLUE,1-u*.35,u]})},
 eggboost(){seed(24);return make(i=>{const t=Math.acos(1-2*R()),a=R()*TAU,y=Math.cos(t),r=Math.sin(t)*.62*(1-.17*y),b=i%7===0;if(i%8===1){const q=.25*Math.cbrt(R());return[Math.sin(t)*Math.cos(a)*q,y*q-.2,Math.sin(t)*Math.sin(a)*q,[1,.55,.08],1.5]}const jag=.14+.1*Math.abs(((a/TAU*9)%1)*2-1);return[Math.cos(a)*r*(b?1.05:1),y*.82,Math.sin(a)*r*(b?1.05:1),y>.3?[1,.86,.55]:y>-.3?[1,.72,.24]:AMBER,.8,y>jag?1:0]})},
 lifts(){seed(27);const G=[.75,.75,.78],P=[[[-.3,-.3,0,.85,.36,.6],AMBER,5],[[-.45,.03,0,.5,.3,.5],AMBER,3],[[-.62,.52,.24,.04,.7,.04],G,.6],[[-.62,.52,-.24,.04,.7,.04],G,.6],[[-.12,.4,.24,.04,.9,.04],G,.6],[[-.12,.4,-.24,.04,.9,.04],G,.6],[[-.37,.87,0,.56,.04,.54],AMBER,1.2],[[.2,.15,.2,.05,1.4,.06],G,1.2],[[.2,.15,-.2,.05,1.4,.06],G,1.2],[[.55,-.2,.17,.66,.04,.09],WHITE,.9],[[.55,-.2,-.17,.66,.04,.09],WHITE,.9],[[.56,.06,0,.48,.46,.5],GREEN,3.6]],T=P.reduce((a,b)=>a+b[2],0)+2.4;
  return make(()=>{let t=R()*T,k=0;while(k<P.length&&t>P[k][2]){t-=P[k][2];k++}if(k<P.length)return[...box(...P[k][0]),P[k][1],.72,k>8?1:0];const a=R()*TAU,r=R()<.6?.16:R()*.16,w=Math.floor(R()*4);return[w%2?-.6:.02,-.5,w<2?.32:-.32].map((v,q)=>v+[Math.cos(a)*r,Math.sin(a)*r,(R()-.5)*.07][q]).concat([SKY,.8])})}
};
/* [tilt, resting turn, sway, spin, size] */
const POSE={name:[.06,0,.12,0,1],hello:[.06,0,.16,0,1],dust:[0,0,.1,0,1],map19:[-.42,.12,.14,0,1.02],map26:[-.5,-.14,.18,0,1.02],fix:[-.85,.22,.2,0,1.02],bpi:[.3,-.5,.22,0,.86],nap:[.42,.5,.2,0,.76],nexus:[.2,-.48,.2,0,.86],sentinel:[.42,-.5,.12,0,.68],poultrify:[.85,0,0,-.55,.92],eggboost:[.12,0,0,.4,.86],lifts:[.3,-.6,.45,0,.84]};
const VS=`attribute vec4 a,b;attribute vec3 ca,cb;attribute float s;uniform float k,t,asp,px,rip;uniform vec4 pose;uniform vec4 act;uniform float scan,gw,pull;uniform vec2 off,ptr,rp;varying vec3 c;varying float al;
void main(){float e=clamp(k*1.7-s*.7,0.,1.);e=e*e*(3.-2.*e);float m=e*(1.-e)*4.;vec3 p=mix(a.xyz,b.xyz,e);float w=mix(a.w,b.w,e);float sg=exp(-676.*(p.y-scan)*(p.y-scan));p.z+=sg*.16;
 p+=act.xyz*w+act.w*w*vec3(sin(s*311.+t*.7),cos(s*177.+t*.6),sin(s*523.+t*.8));p.z+=m*(fract(s*7.)-.35)*2.1;
 p+=m*.34*vec3(sin(s*91.+p.y*4.+t*.6),cos(s*57.+p.x*4.),sin(s*133.+t*.5));p+=.0035*vec3(sin(t+s*40.),cos(t*1.1+s*70.),sin(t*.9+s*99.));
 float cy=cos(pose.y),sy=sin(pose.y),cx=cos(pose.x),sx=sin(pose.x);p*=pose.z;p=vec3(p.x*cy+p.z*sy,p.y,p.z*cy-p.x*sy);p=vec3(p.x,p.y*cx-p.z*sx,p.y*sx+p.z*cx);
 float z=3.4-p.z;vec2 q=p.xy*3.1/z;q.x/=asp;q+=off;
 vec2 d=q-ptr;d.x*=asp;float l=length(d);q+=normalize(d+1e-5)*vec2(1./asp,1.)*pull*exp(-l*l*(4.2/pull-4.));
 vec2 v=q-rp;v.x*=asp;float o=length(v),g=exp(-81.*(o-rip*1.9)*(o-rip*1.9))*exp(-rip*2.2)*step(.001,rip);q+=normalize(v+1e-5)*vec2(1./asp,1.)*.12*g;
 gl_Position=vec4(q,0.,1.);gl_PointSize=min(90.,gw*px*(.75+.6*fract(s*17.))*3.4/z*(1.+g*1.2));c=mix(ca,cb,e)+g*.5+sg*vec3(.9,.75,.4);if(gw>1.)c*=.045;al=(.85+.15*sin(t*1.7+s*300.))*(1.-m*.25);}`;
const FS='precision mediump float;varying vec3 c;varying float al;void main(){float r=length(gl_PointCoord-.5);float f=smoothstep(.5,.12,r);gl_FragColor=vec4(c*f*al,1.);}';
/* what a press does to each shape: [x, y, z, scatter] */
const ACT={map19:[0,0,.4,0],map26:[0,0,.4,0],fix:[0,0,0,0],bpi:[0,.45,0,0],nap:[0,0,0,.62],nexus:[0,-1.9,0,0],sentinel:[0,1,0,0],poultrify:[0,.35,0,.1],eggboost:[0,.5,0,0],lifts:[0,.72,0,0]};
const mids={name:1,hello:1,dust:1};
document.querySelectorAll('canvas.world').forEach(boot);
function boot(cv){
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl){root.classList.add('flat');return}
const P=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));root.classList.add('flat');return}gl.attachShader(P,o)}
gl.linkProgram(P);gl.useProgram(P);const U={};['k','t','asp','px','rip','pose','off','ptr','rp','act','scan','gw','pull'].forEach(n=>U[n]=gl.getUniformLocation(P,n));
const buf={};const cloud=n=>{if(!buf[n]){const s=SHAPES[n]();buf[n]=['p','c'].map(k=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,s[k],gl.STATIC_DRAW);return b})}return buf[n]};
const bind=(n,b,z)=>{const l=gl.getAttribLocation(P,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,z,gl.FLOAT,false,0,0)};
seed(31);const sb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,sb);gl.bufferData(gl.ARRAY_BUFFER,Float32Array.from({length:N},R),gl.STATIC_DRAW);bind('s',sb,1);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,1);
/* scenes */
const tour=cv.closest('.tour'),host=tour||cv.parentElement,q1=s=>host.querySelector(s),scenes=[...host.querySelectorAll('.scene')],names=tour?scenes.map(s=>s.dataset.shape):[cv.dataset.shape,cv.dataset.shape],dock=[...host.querySelectorAll('.dock button')],year=q1('#tourYear'),sub=year&&year.nextElementSibling,tip=q1('.town');
let W,H,pos=0,goal=0,now=-1,ptr=[9,9],pt=[9,9],mx=0,my=0,rp=[0,0],rt=-9,on=false,raf=0,pair='',birth=tour&&!calm?0:1,held=0,hv=0,spin=0,drag=0,vel=0,dn=null,last=0,scan=9,cam=null,moved=null,isTall=tall(),level=0,count=0,slow=.012,low=0;
const size=()=>{const r=low?.75:Math.min(innerWidth<821?1.6:1.75,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;gl.viewport(0,0,cv.width,cv.height);cv._r=r;if(tall()!==isTall){isTall=tall();delete buf.name;pair=''}if(calm)frame(0)};
const read=()=>{if(!tour)return;const q=Math.max(0,Math.min(1,(scrollY-tour.offsetTop)/(tour.offsetHeight-innerHeight)));goal=calm?0:q*(names.length-1)};
const enter=i=>{if(i===now)return;now=i;held=0;stop();hideTip();scenes.forEach((s,n)=>s.classList.toggle('on',n===i));dock.forEach(b=>b.setAttribute('aria-current',+b.dataset.from<=i&&i<=+b.dataset.to?'true':'false'));if(year){year.textContent=names[i]==='map19'?'2019':'2026';year.parentElement.classList.toggle('on',i>0&&i<4)}tour.classList.toggle('intro',!!mids[names[i]])};
function frame(ms){const t=ms/1000,dt=Math.min(.2,t-last);last=t;const wide=!isTall;if(tour){pos+=(goal-pos)*(calm?1:1-Math.exp(-dt*8.4));enter(Math.round(pos));if(birth<1)birth=Math.min(1,birth+dt/1.8)}else pos=calm?1:Math.min(1,pos+dt/1.7);
 let i,f,A,B;if(tour){i=Math.min(names.length-2,Math.floor(pos));f=Math.max(0,Math.min(1,(pos-i-.18)/.64));A=names[i];B=names[i+1];if(birth<1&&i===0&&f===0){B=A;A='dust';f=birth}}else{i=0;f=pos;A='dust';B=names[0]}
 const key=A+B;if(key!==pair){pair=key;const a=cloud(A),b=cloud(B);bind('a',a[0],4);bind('ca',a[1],3);bind('b',b[0],4);bind('cb',b[1],3)}
 hv+=(held-hv)*.09;if(!dn){drag+=vel;vel*=.94;if(Math.abs(vel)<.002)drag*=.985}
 spin+=dt*(1+hv*7);
 const g=f*f*(3-2*f),L=(x,y)=>x+(y-x)*g,p=POSE[A],q=POSE[B],yaw=o=>o[1]+Math.sin(t*.35)*o[2]+(o[3]?(spin*o[3])%TAU:0),C=n=>ACT[n]||[0,0,0,0],c=C(A).map((v,k)=>L(v,C(B)[k])*hv);
 pt[0]+=(ptr[0]-pt[0])*.2;pt[1]+=(ptr[1]-pt[1])*.2;
 const asp=W/H,fit=n=>mids[n]?n==='dust'?1:Math.min(1.5,asp*1.097*(n==='hello'?.8:.88)):wide?Math.min(1,asp/1.5):Math.min(.74,asp*1.15),ox=n=>wide&&!mids[n]?n==='sentinel'?.5:.42:0,oy=n=>n==='dust'?.2:n==='hello'?.47:n==='name'?(wide?.24:.3):wide?0:tour?.34:.3;
 cam={ax:L(p[0],q[0])-my*.16,ay:L(yaw(p),yaw(q))+mx*.3+drag,k:L(p[4]*fit(A),q[4]*fit(B)),ox:L(ox(A),ox(B)),oy:L(oy(A),oy(B)),asp};
 gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(U.k,g);gl.uniform1f(U.t,t%1000);gl.uniform1f(U.asp,asp);gl.uniform1f(U.px,(wide?2.5:2.1)*cv._r*Math.max(.8,Math.min(1.3,H/800)));
 gl.uniform4f(U.pose,cam.ax,cam.ay,cam.k,0);gl.uniform4f(U.act,...c);gl.uniform1f(U.scan,scan);gl.uniform1f(U.pull,mids[B]?.2:/map|fix/.test(B)?.025:.09);gl.uniform2f(U.off,cam.ox,cam.oy);gl.uniform2f(U.ptr,pt[0],pt[1]);const age=t-rt;gl.uniform1f(U.rip,age<2.5?Math.max(.001,age):0);gl.uniform2f(U.rp,rp[0],rp[1]);
 gl.uniform1f(U.gw,1);gl.drawArrays(gl.POINTS,0,N*(level>1?.6:1)|0);if(!level){gl.uniform1f(U.gw,5);gl.drawArrays(gl.POINTS,0,N/9|0)}
 /* on slower devices: first drop the glow, then the sharpness and some points */
 if(++count>40){slow=slow*.95+dt*.05;if(slow>.021&&level<2){level++;count=0;slow=.012;root.classList.add('lite');if(level>1){low=1;size()}}}
 if(moved&&Math.abs(goal-pos)<.02)town();const nx=names[Math.min(names.length-1,i+2)];if(tour&&birth===1&&!buf[nx]&&f<.05&&!calm)cloud(nx);if(on&&!calm)raf=requestAnimationFrame(frame)}
/* the nearest real town under the pointer */
const hideTip=()=>{if(tip)tip.classList.remove('on');moved=null};
const yr=()=>names[now]==='map19'?2019:2026;
function town(){const[mxp,myp]=moved;moved=null;if(!tip||now<1||now>3||!cen.length)return;const v=D.mobile.years[yr()],{ax,ay,k,ox,oy,asp}=cam,cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);let best=-1,bd=26*26,bx,by;
 for(let i=0;i<cen.length;i++){const X=(cen[i][0]-637)/1130*k,Y=-(cen[i][1]-1100)/1130*k,Z=Math.min(1.35,v[i]/100)*.34*k,x=X*cy+Z*sy,z0=Z*cy-X*sy,y=Y*cx-z0*sx,z=3.4-(Y*sx+z0*cx),sxp=((x*3.1/z/asp+ox)+1)/2*W,syp=(1-(y*3.1/z+oy))/2*H,d=(sxp-mxp)**2+(syp-myp)**2;if(d<bd){bd=d;best=i;bx=sxp;by=syp}}
 if(best<0)return tip.classList.remove('on');tip.firstChild.textContent=D.names[best]+', '+D.prov[best];tip.lastChild.textContent=v[best]?v[best]+' Mbps in '+yr():'Too few tests to judge in '+yr();tip.style.transform=`translate(${Math.max(8,Math.min(W-220,bx-100))}px,${Math.max(70,by-74)}px)`;tip.classList.add('on')}
/* the country as music: a line sweeps north to south and each step plays the average speed there */
let ac,timers=[],song=null;
function stop(){timers.forEach(clearTimeout);timers=[];scan=9;if(song){song.textContent='Play it as music';song=null;sub.textContent='Mobile internet speed, by town'}}
function play(b){if(song){stop();return}ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();song=b;b.textContent='Stop the music';const v=D.mobile.years[yr()],n=36,y0=Math.min(...cen.map(c=>c[1])),y1=Math.max(...cen.map(c=>c[1])),st=.19;
 const out=ac.createGain(),dl=ac.createDelay(),fb=ac.createGain();out.gain.value=.22;dl.delayTime.value=st*1.5;fb.gain.value=.32;out.connect(ac.destination);out.connect(dl);dl.connect(fb);fb.connect(dl);fb.connect(ac.destination);
 for(let k=0;k<n;k++){const a=y0+(y1-y0)*k/n,z=y0+(y1-y0)*(k+1)/n,r=cen.map((c,i)=>c[1]>=a&&c[1]<=z?v[i]:0).filter(Boolean),avg=r.reduce((x,y)=>x+y,0)/r.length;
  timers.push(setTimeout(()=>{scan=-((a+z)/2-1100)/1130;if(!r.length){sub.textContent='Too few tests here';return}sub.textContent='Average here: '+Math.round(avg)+' Mbps';const d=Math.round(avg/90*17),hz=130.8*2**(Math.floor(d/5)+[0,2,4,7,9][d%5]/12),T=ac.currentTime;[[1,'triangle',.5],[2,'sine',.18]].forEach(([m,w,l])=>{const o=ac.createOscillator(),e=ac.createGain();o.type=w;o.frequency.value=hz*m;e.gain.setValueAtTime(0,T);e.gain.linearRampToValueAtTime(l,T+.012);e.gain.exponentialRampToValueAtTime(.001,T+.6);o.connect(e).connect(out);o.start(T);o.stop(T+.65)})},k*st*1000))}
 timers.push(setTimeout(stop,n*st*1000+500))}
host.querySelectorAll('.song').forEach(b=>b.onclick=()=>play(b));
/* press and hold: finger, mouse, Space or Enter */
host.querySelectorAll('.hold').forEach(b=>{const go=e=>{held=1;b.classList.add('down')},end=()=>{held=0;b.classList.remove('down')};let by=0;
 b.addEventListener('pointerdown',e=>{by=1;b.setPointerCapture(e.pointerId);go()});['pointerup','pointercancel','lostpointercapture','blur'].forEach(k=>b.addEventListener(k,end));
 b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();by=1;go()}});b.addEventListener('keyup',end);b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('click',()=>{if(!by){go();setTimeout(end,1600)}by=0})});
const spot=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2]};
host.addEventListener('pointermove',e=>{ptr=spot(e);if(pt[0]>5)pt=ptr.slice();mx=ptr[0];my=ptr[1];const r=cv.getBoundingClientRect();moved=e.target.closest('a,button')?null:[e.clientX-r.left,e.clientY-r.top];if(dn!==null){vel=(e.clientX-dn)*.006;drag+=vel;dn=e.clientX}},{passive:true});
host.addEventListener('pointerleave',()=>{ptr=[9,9];pt=[9,9];hideTip()});
host.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;rp=spot(e);rt=performance.now()/1000;dn=e.clientX;const r=cv.getBoundingClientRect();moved=[e.clientX-r.left,e.clientY-r.top]},{passive:true});
['pointerup','pointercancel'].forEach(k=>addEventListener(k,()=>{dn=null}));
dock.forEach(b=>b.onclick=()=>{const i=+b.dataset.from;scrollTo({top:tour.offsetTop+i/(names.length-1)*(tour.offsetHeight-innerHeight),behavior:'smooth'})});
new ResizeObserver(size).observe(cv);addEventListener('scroll',read,{passive:true});
const start=()=>{size();read();if(tour)pos=goal;new IntersectionObserver(e=>{on=e[0].isIntersecting;cancelAnimationFrame(raf);if(on)raf=requestAnimationFrame(frame);else stop()}).observe(cv)};
Promise.race([document.fonts?document.fonts.load('700 200px Inter','Lance'):0,new Promise(r=>setTimeout(r,1200))]).then(start,start);
}
})();
