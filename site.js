const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cp=$('#copy');
if(cp)cp.onclick=async()=>{const say=$('#copied');try{await navigator.clipboard.writeText('lrm.ocampo.ph@gmail.com');say.textContent='Email address copied.'}catch(e){const r=document.createRange();r.selectNodeContents($('.mail'));const s=getSelection();s.removeAllRanges();s.addRange(r);say.textContent='Address selected. Press Ctrl+C or Command+C to copy it.'}};
const dlg=$('dialog');
if(dlg){$$('.pic').forEach(b=>b.onclick=()=>{const i=$('img',b),d=$('img',dlg);d.src=i.src;d.alt=i.alt;dlg.showModal()});dlg.onclick=e=>{if(e.target===dlg)dlg.close()}}
const under=new Set(),nav=new IntersectionObserver(es=>{es.forEach(e=>under[e.isIntersecting?'add':'delete'](e.target));$('.nav').classList.toggle('dark',under.size>0)},{rootMargin:'-26px 0px -'+(innerHeight-28)+'px 0px'});$$('[data-dark]').forEach(d=>nav.observe(d));
const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* project tiles build themselves when they arrive, and their shapes move away from the pointer */
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{threshold:.35});
$$('.tile').forEach(t=>{seen.observe(t);if(quiet)return;const sv=$('svg',t),bits=$$('.pop',sv);if(!bits.length)return;
 const at=bits.map(b=>{const g=b.getBBox();return[g.x+g.width/2,g.y+g.height/2]});
 sv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=sv.getBoundingClientRect(),k=sv.viewBox.baseVal.width/r.width,x=(e.clientX-r.left)*k,y=(e.clientY-r.top)*k;bits.forEach((b,i)=>{const dx=at[i][0]-x,dy=at[i][1]-y,d=Math.hypot(dx,dy)||1,f=Math.max(0,1-d/70);b.style.translate=f?`${dx/d*f*16}px ${dy/d*f*16}px`:'';b.style.scale=f?1+f*.35:''})});
 sv.addEventListener('pointerleave',()=>bits.forEach(b=>{b.style.translate='';b.style.scale=''}))});
