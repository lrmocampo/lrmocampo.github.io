/* Lance's own Memoji. The recording holds real head turns and expressions:
   the pointer picks the closest real head angle, and a tap plays a real expression. */
(function(){
const M={"cols":12,"rows":13,"poses":[[-0.014,0.003,0.553,0.414,0.634,0.75],[0.002,0.015,0.544,0.414,0.63,0.741],[0.026,-0.014,0.553,0.405,0.625,0.722],[-0.017,-0.045,0.574,0.388,0.606,0.674],[-0.06,-0.011,0.551,0.407,0.625,0.718],[-0.035,0.051,0.559,0.442,0.655,0.792],[-0.02,0.063,0.568,0.438,0.674,0.815],[-0.075,-0.04,0.554,0.389,0.59,0.653],[0.085,-0.016,0.557,0.404,0.627,0.725],[-0.021,-0.096,0.576,0.381,0.569,0.618],[-0.032,0.098,0.557,0.455,0.674,0.826],[-0.01,0.105,0.56,0.453,0.694,0.85],[-0.114,-0.013,0.55,0.407,0.627,0.718],[-0.074,-0.099,0.566,0.383,0.562,0.609],[0.128,-0.007,0.564,0.403,0.637,0.727],[-0.013,-0.137,0.582,0.391,0.558,0.611],[-0.14,-0.005,0.543,0.406,0.641,0.715],[-0.0,0.141,0.556,0.464,0.713,0.882],[0.149,-0.007,0.572,0.4,0.653,0.722],[-0.059,-0.14,0.568,0.392,0.558,0.609],[-0.022,0.155,0.552,0.47,0.706,0.87],[0.035,-0.157,0.561,0.395,0.549,0.609],[0.072,-0.145,0.551,0.394,0.56,0.611],[-0.169,0.003,0.535,0.405,0.657,0.713],[0.115,-0.129,0.541,0.39,0.581,0.618],[-0.011,-0.174,0.584,0.4,0.553,0.616],[0.182,-0.003,0.58,0.397,0.664,0.711],[0.142,-0.118,0.532,0.388,0.597,0.618],[-0.202,-0.002,0.499,0.404,0.669,0.692],[-0.018,0.201,0.547,0.485,0.734,0.905],[0.207,0.008,0.589,0.397,0.683,0.72],[-0.071,-0.197,0.566,0.411,0.549,0.609],[0.189,-0.103,0.523,0.384,0.634,0.625],[0.045,0.214,0.469,0.486,0.762,0.944],[0.063,0.211,0.47,0.487,0.764,0.947],[-0.073,0.208,0.451,0.484,0.769,0.935],[-0.227,0.014,0.516,0.406,0.69,0.711],[-0.119,-0.194,0.565,0.411,0.546,0.604],[-0.113,0.202,0.444,0.483,0.773,0.928],[0.091,0.217,0.472,0.487,0.769,0.947],[0.24,0.01,0.597,0.392,0.704,0.711],[0.16,0.189,0.513,0.479,0.799,0.926],[-0.189,-0.163,0.538,0.402,0.581,0.59],[0.18,0.175,0.534,0.473,0.803,0.91],[-0.175,0.187,0.417,0.476,0.778,0.905],[0.241,-0.097,0.513,0.385,0.683,0.632],[0.214,0.153,0.552,0.464,0.812,0.891],[-0.22,-0.145,0.534,0.396,0.609,0.588],[-0.207,0.176,0.41,0.472,0.787,0.894],[0.269,-0.043,0.534,0.378,0.697,0.637],[-0.273,0.021,0.484,0.406,0.694,0.692],[-0.25,-0.124,0.523,0.392,0.639,0.59],[0.253,0.127,0.564,0.454,0.808,0.856],[-0.275,-0.102,0.52,0.39,0.66,0.595],[-0.262,0.137,0.412,0.462,0.782,0.859],[-0.302,-0.06,0.517,0.382,0.674,0.602]],"clips":{"wink":[56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85],"wow":[56,57,58,59,60,61,62,63,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,79,80,81,82,83,84,85],"laugh":[102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149]}},SAY=['Hi, I’m Lance!','Got a messy spreadsheet?','Thanks for stopping by.'],PLAY=['wink','laugh','wow'];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,C=256;
const faces=[...document.querySelectorAll('.face')];if(!faces.length)return;
let sheet;
const load=()=>{const i=new Image();i.src='img/memoji.webp';i.decode().then(()=>{sheet=i;faces.forEach(f=>f.start())},()=>{})};
faces.forEach(btn=>{
 const img=btn.querySelector('img'),bub=btn.querySelector('.bub');let n=0,bt,clip=null,t0=0,x=0,y=0,tx=0,ty=0,last=0,next=0,raf=0,cur=0;
 const act=k=>{clip=M.clips[k];t0=performance.now()};
 btn.addEventListener('click',()=>{act(PLAY[n%3]);bub.textContent=SAY[n%3];n++;bub.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>bub.classList.remove('on'),2800)});
 btn.start=()=>{
  const cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=cv.height=2*C;cv.setAttribute('aria-hidden','true');
  const draw=(f,dx,dy)=>{c.clearRect(0,0,2*C,2*C);c.drawImage(sheet,f%M.cols*C,Math.floor(f/M.cols)*C,C,C,dx*2,dy*2,2*C,2*C)};
  const aim=e=>{const r=btn.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,l=Math.hypot(dx,dy)||1,k=Math.min(1,l/420);tx=dx/l*k*.24;ty=dy/l*k*.15;last=performance.now()};
  addEventListener('pointermove',aim,{passive:true});addEventListener('pointerdown',aim,{passive:true});
  const far=i=>(M.poses[i][0]-x)**2+(M.poses[i][1]-y)**2;
  const loop=t=>{raf=requestAnimationFrame(loop);
   if(clip){const i=Math.floor((t-t0)/72);if(i<clip.length){draw(clip[Math.max(0,i)],0,0);return}clip=null;x=y=0;next=t+2500}
   if(t-last>3500&&t>next){if(Math.random()<.3){act('wink');next=t+7000;return}tx=(Math.random()-.5)*.3;ty=(Math.random()-.5)*.12;next=t+1500+Math.random()*2200}
   x+=(tx-x)*.12;y+=(ty-y)*.12;let b=0;for(let i=1;i<M.poses.length;i++)if(far(i)<far(b))b=i;if(far(b)<far(cur)*.8)cur=b;
   const p=M.poses[cur],lim=v=>Math.max(-7,Math.min(7,v));draw(cur,lim((x-p[0])*p[4]*.6),lim((y-p[1])*p[5]*.6))};
  img.replaceWith(cv);act('wink');btn._aim=(a,b)=>{clip=null;tx=a;ty=b;last=performance.now()+1e6};btn._act=act;
  new IntersectionObserver(e=>{cancelAnimationFrame(raf);if(e[0].isIntersecting)raf=requestAnimationFrame(loop)}).observe(btn)}
});
if(!calm){if(document.readyState==='complete')load();else addEventListener('load',load)}
})();
