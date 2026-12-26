/* Draws every town in the Philippines from window.PH (see tools/build-map-data.py) */
(function(){
const D=window.PH;if(!D)return;
const STOPS=[[0,29,59,143],[.38,47,107,255],[.7,108,196,255],[1,255,255,255]],MAX={mobile:100,fixed:200},NONE=[58,58,63];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rgb=t=>{t=Math.max(0,Math.min(1,t));let i=1;while(i<STOPS.length-1&&t>STOPS[i][0])i++;const a=STOPS[i-1],b=STOPS[i],k=(t-a[0])/(b[0]-a[0]);return[1,2,3].map(n=>a[n]+(b[n]-a[n])*k)};
let geo;
function shapes(){if(geo)return geo;geo=D.shapes.map(rs=>{const p=new Path2D();let x0=1e9,y0=1e9,x1=0,y1=0;rs.forEach(r=>{let x=r[0],y=r[1];p.moveTo(x,y);for(let i=0;i<r.length;i+=2){if(i){x+=r[i];y+=r[i+1];p.lineTo(x,y)}if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}p.closePath()});return{p,b:[x0,y0,x1,y1]}});return geo}
window.PHMap=class{
 constructor(cv,o={}){this.cv=cv;this.c=cv.getContext('2d');this.service=o.service||'mobile';this.sel=-1;this.marks=[];this.g=shapes();this.col=D.names.map(()=>NONE.slice());this.hc=document.createElement('canvas').getContext('2d');
  new ResizeObserver(()=>this.size()).observe(cv);
  if(o.tip)this.hover(o.tip,o.pick)}
 size(){const w=this.cv.clientWidth,r=Math.min(2,devicePixelRatio||1);if(!w)return;this.cv.width=Math.round(w*r);this.cv.height=Math.round(w*r*D.h/D.w);this.k=this.cv.width/D.w;this.draw()}
 target(y){const v=D[this.service].years[y],m=MAX[this.service];return v.map(n=>n?rgb(n/m):NONE)}
 set(year,ms=600){this.year=year;const to=this.target(year),from=this.col;cancelAnimationFrame(this.raf);if(calm||!ms){this.col=to;this.draw();return}
  const t0=performance.now(),step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms));this.col=from.map((a,i)=>[a[0]+(to[i][0]-a[0])*k,a[1]+(to[i][1]-a[1])*k,a[2]+(to[i][2]-a[2])*k]);this.draw();if(k<1)this.raf=requestAnimationFrame(step)};this.raf=requestAnimationFrame(step)}
 draw(){const c=this.c,k=this.k;if(!k)return;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv.width,this.cv.height);c.setTransform(k,0,0,k,0,0);c.lineWidth=.6/k;c.strokeStyle='rgba(0,0,0,.55)';
  this.g.forEach((s,i)=>{const a=this.col[i];c.fillStyle=`rgb(${a[0]|0},${a[1]|0},${a[2]|0})`;c.fill(s.p);c.stroke(s.p)});
  c.lineWidth=2/k;c.strokeStyle='#ff9f0a';this.marks.forEach(i=>{const[x,y]=this.mid(i);c.beginPath();c.arc(x,y,24,0,7);c.stroke()});
  if(this.sel>=0){const s=this.g[this.sel],[x,y]=this.mid(this.sel);c.strokeStyle='#ff9f0a';c.lineWidth=2.5/k;c.stroke(s.p);c.beginPath();c.arc(x,y,Math.max(34,(s.b[2]-s.b[0])*.8),0,7);c.stroke()}}
 mid(i){const b=this.g[i].b;return[(b[0]+b[2])/2,(b[1]+b[3])/2]}
 at(e){const r=this.cv.getBoundingClientRect(),x=(e.clientX-r.left)*D.w/r.width,y=(e.clientY-r.top)*D.h/r.height;
  for(let i=0;i<this.g.length;i++){const s=this.g[i],b=s.b;if(x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]&&this.hc.isPointInPath(s.p,x,y))return i}return-1}
 hover(tip,pick){const show=e=>{const i=this.at(e);if(i<0){tip.classList.remove('on');return i}const v=D[this.service].years[this.year][i];
   tip.textContent='';const b=document.createElement('b');b.textContent=D.names[i];tip.append(b,`${v?v+' Mbps in '+this.year:'Too few tests in '+this.year}`);
   const r=this.cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;tip.style.transform=`translate(${Math.max(0,Math.min(r.width-tip.offsetWidth,x-tip.offsetWidth/2))}px,${y-tip.offsetHeight-16}px)`;tip.classList.add('on');return i};
  this.cv.addEventListener('pointermove',show);this.cv.addEventListener('pointerleave',()=>tip.classList.remove('on'));
  this.cv.addEventListener('click',e=>{const i=show(e);if(i>=0&&pick)pick(i)})}
};
window.PHMap.calm=calm;
})();
