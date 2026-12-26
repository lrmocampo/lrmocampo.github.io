/* One small interactive per project. Except for the broadband map, all numbers here are made up and labelled so on the page. */
const NS='http://www.w3.org/2000/svg';
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const txt=(p,x,y,s,a={})=>{const e=el('text',{x,y,'font-size':14,fill:'#5f5f64',...a},p);e.textContent=s;return e};
const rnd=s=>()=>((s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),(s^s>>>14)>>>0)/4294967296);
const put=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
const seg=(id,fn)=>{const b=$$('#'+id+' button');b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));fn(x.dataset.v)})};
const slim=()=>innerWidth<620;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEMO={
broadband(){
 const D=PH,cv=$('#bigMap'),m=new PHMap(cv,{tip:$('#bigTip'),pick:i=>choose(i)}),Y=$('#year'),out=$('#yearOut'),find=$('#find');let svc='mobile',cur=-1,timer;
 const place=i=>D.names[i]+', '+D.prov[i],list=$('#towns'),index=new Map();
 D.names.forEach((n,i)=>{const o=document.createElement('option');o.value=place(i);list.append(o);index.set(place(i).toLowerCase(),i)});
 const show=(ms)=>{out.textContent=Y.value==='2026'?'2026 (to September)':Y.value;m.set(+Y.value,ms)};
 function choose(i){cur=i;m.sel=i;m.draw();const s=D[svc],v=s.speed[i],t=D.stats[svc].target;put('tName',D.names[i]);put('tProv',D.regions[D.region[i]]==='Metro Manila'?'Metro Manila':D.prov[i].replace(' (not a province)','')+', '+D.regions[D.region[i]]);
  put('tSpeed',v==null?'Unknown':Math.round(v)+' Mbps');put('tVs',v==null?'Too few tests':v>=t?'Yes':'No');put('tRank',s.rank[i]?'#'+s.rank[i]:'None');
  put('tNote',v==null?`Too few tests or devices here (${s.tests[i].toLocaleString('en')} tests in the last four quarters), so I do not judge it. That does not mean the service is bad.`:`Based on ${s.tests[i].toLocaleString('en')} tests, October 2025 to September 2026. The halfway mark for the country is ${t} Mbps.`)}
 function table(){const b=$('#fix');b.textContent='';D.stats[svc].top.forEach(([i,n,p,v],k)=>{const r=b.insertRow();r.insertCell().textContent=k+1;const c=r.insertCell(),bt=document.createElement('button');bt.type='button';bt.textContent=D.names[i];bt.onclick=()=>{choose(i);cv.scrollIntoView({block:'center',behavior:still?'auto':'smooth'})};c.append(bt);const s=document.createElement('span');s.textContent=p.includes('not a province')?D.regions[D.region[i]]:p;c.append(s);r.insertCell().textContent=Math.round(v)+' Mbps'});
  put('fixCap',`${svc==='mobile'?'Mobile':'Home broadband'}: the ten places where the most people have the biggest shortfall`);m.marks=D.stats[svc].top.map(r=>r[0])}
 seg('svc',v=>{clearInterval(timer);svc=v;m.service=v;Y.min=v==='mobile'?2019:2022;Y.value=2026;put('lgMax',v==='mobile'?'100+ Mbps':'200+ Mbps');table();show(500);choose(cur)});
 Y.oninput=()=>{clearInterval(timer);show(250)};
 $('#play').onclick=()=>{clearInterval(timer);Y.value=Y.min;show(500);timer=setInterval(()=>{if(+Y.value>=2026)return clearInterval(timer);Y.value=+Y.value+1;show(500)},700)};
 const pick=()=>{const q=find.value.trim().toLowerCase();if(!q)return;let i=index.get(q);if(i===undefined){i=D.names.findIndex(n=>n.toLowerCase()===q);if(i<0)i=D.names.findIndex(n=>n.toLowerCase().includes(q))}if(i>=0){choose(i);put('findMsg','')}else put('findMsg','No town by that name. Check the spelling or pick one from the list.')};
 find.onchange=pick;$('#findForm').onsubmit=e=>{e.preventDefault();pick()};
 table();show(0);choose(D.names.findIndex((n,i)=>n==='City of Makati'));
 trend();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;trend()}});
 function trend(){const h=$('#trend');h.textContent='';const T=D.mobile.trend,s=slim(),W=s?380:1000,H=s?360:440,L=36,R=s?98:150,top=14,bot=34,X=i=>L+(W-L-R)*i/(T.q.length-1),Yy=v=>H-bot-(H-bot-top)*v/120;
  const g=el('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Line chart of average mobile download speed by quarter. Metro Manila rose from 19 to 117 megabits per second, the Philippines from 15 to 88, and BARMM from 10 to 42.'},h);
  [0,40,80,120].forEach(v=>{el('line',{x1:L,x2:W-R,y1:Yy(v),y2:Yy(v),stroke:'#d2d2d7'},g);txt(g,L-8,Yy(v)+5,v,{'text-anchor':'end',fill:'#5f5f64'})});
  T.q.forEach((q,i)=>{if(q.endsWith('Q1')&&(!s||i%8===0))txt(g,X(i),H-8,q.slice(0,4),{'text-anchor':'middle',fill:'#5f5f64'})});
  [['Metro Manila','#0071e3',4],['Philippines','#86868b',2.5],['Cordillera','#86868b',2.5],['BARMM','#d9480f',4]].forEach(([n,c,w])=>{const r=T.r[n];el('path',{d:'M'+r.map((v,i)=>X(i).toFixed(1)+' '+Yy(v).toFixed(1)).join('L'),fill:'none',stroke:c,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'},g);const last=r[r.length-1];txt(g,X(r.length-1)+10,Yy(last)+5,`${n} ${Math.round(last)}`,{fill:c==='#86868b'?'#5f5f64':c==='#0071e3'?'#0066cc':c,'font-weight':600,'font-size':s?13:15})})}
},
bpi(){
 const r=rnd(11),P=[];for(let i=0;i<200;i++){const bad=i<40,s=Math.max(2,Math.min(98,(bad?66:36)+(r()+r()+r()-1.5)*(bad?36:42)));P.push({bad,s})}
 const g=$('#art'),I=$('#cut');let line,lab,dots=[];
 const make=()=>{g.textContent='';dots=[];const s=slim(),W=s?380:1000,H=s?300:330,B=s?25:50,rad=s?5:7,st={};g.setAttribute('viewBox',`0 0 ${W} ${H}`);
  P.slice().sort((a,b)=>b.bad-a.bad).forEach(p=>{const b=Math.floor(p.s/100*B);st[b]=(st[b]||0)+1;dots.push([p,el('circle',{cx:(b+.5)*W/B,cy:H-34-(st[b]-.5)*rad*2.35,r:rad},g)])});
  el('line',{x1:0,x2:W,y1:H-30,y2:H-30,stroke:'#86868b'},g);txt(g,0,H-8,'Low risk score');txt(g,W,H-8,'High risk score',{'text-anchor':'end'});line=el('line',{y1:0,y2:H-30,stroke:'#1d1d1f','stroke-width':2,'stroke-dasharray':'5 5'},g);g._W=W;g._B=B;draw()};
 const draw=()=>{const c=+I.value,x=c/100*g._W;line.setAttribute('x1',x);line.setAttribute('x2',x);let hit=0,miss=0,fa=0;dots.forEach(([p,d])=>{const f=Math.floor(p.s/100*g._B)+.5>=c/100*g._B;if(p.bad)f?hit++:miss++;else if(f)fa++;d.setAttribute('fill',p.bad?'#d9480f':'#0071e3');d.setAttribute('opacity',f?1:.28)});put('cutOut',c);put('nHit',`${hit} of 40`);put('nMiss',miss);put('nFalse',fa)};
 I.oninput=draw;make();addEventListener('resize',make);
},
nap(){
 const r=rnd(5),g=$('#art'),N=240,G=[['Group A','','#0071e3'],['Group B','','#d9480f'],['Group C','','#248a3d']];
 const B=[...Array(N)].map(()=>{const v=r();return v<.52?0:v<.8?1:2});let sorted=false,C=[],labs=[];
 const spot=(i,k,s)=>{const cell=s?17:22;if(!sorted){const n=s?20:40;return[(i%n)*(s?19:25),Math.floor(i/n)*(s?19:25)]}
  if(s){const y=[24,190,300][B[i]];return[(k%20)*19,y+Math.floor(k/20)*19]}return[B[i]*345+(k%12)*25,44+Math.floor(k/12)*25]};
 const make=()=>{g.textContent='';const s=slim();g.setAttribute('viewBox',s?'0 0 380 400':'0 0 1000 330');C=B.map(()=>el('rect',{width:s?15:20,height:s?15:20,rx:4,class:'mv'},g));labs=G.map(([n,d,c],i)=>{const t=txt(g,s?0:i*345,s?[14,180,290][i]:26,n+': '+B.filter(b=>b===i).length+' items',{class:'mv','font-weight':600,'font-size':s?14:18,fill:c==='#0071e3'?'#0066cc':c==='#248a3d'?'#1d7030':'#c2410c'});return t});draw()};
 const draw=()=>{const k=[0,0,0],s=slim();C.forEach((e,i)=>{const[x,y]=spot(i,k[B[i]]++,s);e.style.transform=`translate(${x}px,${y}px)`;e.style.transitionDelay=still?'0s':(i%40)*8+'ms';e.setAttribute('fill',sorted?G[B[i]][2]:'#86868b')});labs.forEach(l=>l.setAttribute('opacity',sorted?1:0));$('#sort').textContent=sorted?'Mix them up again':'Sort them';put('say',sorted?'Same items, but now each group can have an owner and a next step.':'240 items in one long list. Where would you start?')};
 $('#sort').onclick=()=>{sorted=!sorted;draw()};make();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;make()}});
},
nexus(){
 const S=[['A',.62,1.1],['B',.18,9.2],['C',.44,5.8],['D',.75,.8],['E',.30,3.1],['F',.52,3.9],['G',.09,7.4],['H',.36,1.6]],g=$('#art');let by='both',R;
 const f={chance:s=>s[1]/.8,cost:s=>s[2]/10,both:s=>s[1]*s[2]/2.8},lab={chance:s=>Math.round(s[1]*100)+'% chance',cost:s=>s[2].toFixed(1)+' points lost',both:s=>(s[1]*s[2]).toFixed(2)+' points at risk'};
 const make=()=>{g.textContent='';const s=slim(),W=s?380:1000;g.setAttribute('viewBox',`0 0 ${W} 376`);R=S.map(d=>{const q=el('g',{class:'mv'},g);txt(q,0,26,'Item '+d[0],{fill:'#1d1d1f','font-weight':600,'font-size':s?15:17});const b=el('rect',{x:s?58:80,y:4,height:32,rx:8,class:'mv'},q);b.style.transition='width .8s cubic-bezier(.28,.11,.32,1),fill .4s';const t=txt(q,0,26,'',{fill:'#1d1d1f','font-size':s?13:15});return{d,q,b,t,w:s?190:720,x:s?58:80}});draw()};
 const draw=()=>{const o=S.slice().sort((a,b)=>f[by](b)-f[by](a));R.forEach(r=>{const k=o.indexOf(r.d),w=Math.max(6,Math.min(1,f[by](r.d))*r.w);r.q.style.transform=`translateY(${k*47}px)`;r.b.setAttribute('width',w);r.b.style.width=w+'px';r.b.setAttribute('fill',k<3?'#d9480f':'#a1a1a6');r.t.setAttribute('x',r.x+w+10);r.t.textContent=lab[by](r.d)});put('say',`Fix first: ${o.slice(0,3).map(x=>'item '+x[0]).join(', ')}. `+{chance:'This list ignores cost. Items D and A fail often, but little is lost when they do.',cost:'This list ignores likelihood. Item G would be expensive, but it almost never fails.',both:'Chance times cost puts the biggest real risks on top.'}[by])};
 seg('by',v=>{by=v;draw()});make();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;make()}});
},
sentinel(){
 const r=rnd(23),Q=[...Array(72)].map((_,i)=>{let v=93+(r()-.5)*7;if(i===17||i===29)v-=9;if(i>40)v-=(i-40)*1.75;return Math.max(18,v)}),CALL=62,g=$('#art'),I=$('#lim');
 const make=()=>{g.textContent='';const s=slim(),W=s?380:1000,H=s?320:380,X=i=>i/71*W,Y=v=>14+(H-54)*(1-v/100),L=+I.value;g.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const real=Q.findIndex((v,i)=>i>40&&v<L),fa=Q.filter((v,i)=>i<=40&&v<L).length,cx=X(CALL);
  if(real>=0&&real<CALL)el('rect',{x:X(real),y:14,width:cx-X(real),height:H-54,fill:'#0071e3',opacity:.12},g);
  el('path',{d:'M'+Q.map((v,i)=>X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('L'),fill:'none',stroke:'#1d1d1f','stroke-width':3,'stroke-linejoin':'round'},g);
  el('line',{x1:0,x2:W,y1:Y(L),y2:Y(L),stroke:'#0071e3','stroke-width':2,'stroke-dasharray':'6 5'},g);txt(g,0,Y(L)+20,'Alert line',{fill:'#0066cc','font-weight':600});
  el('line',{x1:cx,x2:cx,y1:14,y2:H-40,stroke:'#d9480f','stroke-width':2},g);txt(g,cx-8,H-50,'People notice',{'text-anchor':'end',fill:'#c2410c','font-weight':600});
  Q.forEach((v,i)=>{if(i<=40&&v<L)el('circle',{cx:X(i),cy:Y(v),r:6,fill:'#ff9f0a'},g)});if(real>=0)el('circle',{cx:X(real),cy:Y(Q[real]),r:8,fill:'#0071e3'},g);
  txt(g,0,H-10,'Hour 0');txt(g,W,H-10,'Hour 72',{'text-anchor':'end'});
  put('limOut',L+' out of 100');put('nWarn',real>=0&&real<CALL?(CALL-real)+' hours':'None');put('nFalse',fa)};
 I.oninput=make;make();addEventListener('resize',make);
},
poultrify(){
 const g=$('#art'),I=$('#heat');
 const sim=(fz,heat)=>{let t=27,on=0,sw=0,last=0;const o=[];for(let i=0;i<480;i++){const out=25+heat*Math.sin(Math.PI*i/480);let f;if(fz){const m=(a,b,c)=>Math.max(0,Math.min((t-a)/(b-a),(c-t)/(c-b))),cool=t<=26?1:Math.max(0,27.5-t)/1.5,ok=m(26,27.5,29),warm=m(27.5,29,30.5),hot=t>=30.5?1:Math.max(0,(t-29)/1.5);f=(ok*.25+warm*.65+hot)/((cool+ok+warm+hot)||1)}else{if(t>29.2)on=1;if(t<26.8)on=0;f=on;if(on!==last){sw++;last=on}}t+=.05*(out+5-t)-f*.55*(.5+heat/14);o.push(t)}return{o,sw,swing:Math.max(...o.slice(100,440))-Math.min(...o.slice(100,440))}};
 const make=()=>{g.textContent='';const s=slim(),W=s?380:1000,H=s?320:380,h=+I.value,a=sim(0,h),b=sim(1,h),X=i=>i/479*W,Y=v=>14+(H-54)*(1-(v-23)/11);g.setAttribute('viewBox',`0 0 ${W} ${H}`);
  [24,28,32].forEach(v=>{el('line',{x1:0,x2:W,y1:Y(v),y2:Y(v),stroke:'#d2d2d7'},g);});
  [[a.o,'#a1a1a6',2.5],[b.o,'#0071e3',4]].forEach(([o,c,w])=>el('path',{d:'M'+o.map((v,i)=>i%2?'':X(i).toFixed(1)+' '+Y(v).toFixed(1)).filter(Boolean).join('L'),fill:'none',stroke:c,'stroke-width':w,'stroke-linejoin':'round'},g));
  [24,28,32].forEach(v=>txt(g,0,Y(v)-6,v+'°C'));txt(g,0,H-10,'Morning');txt(g,W,H-10,'Evening',{'text-anchor':'end'});put('heatOut','+'+h+'°C');put('nA',a.swing.toFixed(1)+'°C');put('nB',b.swing.toFixed(1)+'°C');put('nS',a.sw)};
 I.oninput=make;make();addEventListener('resize',make);
},
eggboost(){
 const g=$('#art');let v='second',C;const make=()=>{g.textContent='';const s=slim(),n=s?9:27,p=s?40:36,W=n*p;g.setAttribute('viewBox',`0 0 ${W} ${Math.ceil(81/n)*p}`);C=[...Array(81)].map((_,i)=>el('ellipse',{cx:(i%n+.5)*p,cy:(Math.floor(i/n)+.5)*p,rx:p*.31,ry:p*.4,class:'mv'},g));draw()};
 const draw=()=>{C.forEach((e,i)=>{const on=v==='all'||v==='final'&&i<12||v==='second'&&i===1;e.setAttribute('fill',v!=='all'&&i===1?'#ff9f0a':on?'#1d1d1f':'#d2d2d7')});put('say',{all:'81 teams entered Spark-A-Change 2.0.',final:'12 became finalists. EggBoost is the orange one.',second:'EggBoost finished 2nd, and also won Best Prototype.'}[v])};seg('stage',x=>{v=x;draw()});make();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;make()}});
},
lifts(){
 const cv=$('#art'),c=cv.getContext('2d');let W,H,y=0,v=0,x=0,trail=[],raf,vis=false;const P=$('#kp'),K=$('#kd');
 const size=()=>{W=cv.clientWidth;H=slim()?240:300;const r=Math.min(2,devicePixelRatio||1);cv.style.height=H+'px';cv.width=W*r;cv.height=H*r;c.setTransform(r,0,0,r,0,0);paint()};
 const step=()=>{const a=-(+P.value)*.0016*y-(+K.value)*.0125*v;v+=a;y+=v;const lim=H/2-52;if(Math.abs(y)>lim){y=Math.sign(y)*lim;v*=-.3}x+=2.2;trail.push(y);if(trail.length>W*.62/2.2)trail.shift()};
 const paint=()=>{c.clearRect(0,0,W,H);c.fillStyle='#fff';c.fillRect(0,20,W,H-40);const T=90,off=x%T;for(let i=-1;i<W/T+1;i++){const n=Math.floor(x/T)+i;if(n%4===0){c.fillStyle='#34c759';c.beginPath();c.roundRect(i*T-off+12,H/2-22,44,44,8);c.fill()}}
  c.fillStyle='#1d1d1f';c.fillRect(0,12,W,10);c.fillRect(0,H-22,W,10);c.setLineDash([6,8]);c.strokeStyle='#a1a1a6';c.beginPath();c.moveTo(0,H/2);c.lineTo(W,H/2);c.stroke();c.setLineDash([]);
  const rx=W*.66;c.strokeStyle='#0071e3';c.lineWidth=3;c.beginPath();trail.forEach((q,i)=>{const X=rx-(trail.length-i)*2.2;i?c.lineTo(X,H/2+q):c.moveTo(X,H/2+q)});c.stroke();c.lineWidth=1;
  c.save();c.translate(rx,H/2+y);c.rotate(Math.max(-.5,Math.min(.5,v*.16)));c.fillStyle='#ff9f0a';c.beginPath();c.roundRect(-30,-22,56,44,9);c.fill();c.fillStyle='#1d1d1f';c.fillRect(26,-15,28,6);c.fillRect(26,9,28,6);c.beginPath();c.roundRect(-16,-13,24,26,6);c.fill();c.restore();
  put('off',Math.abs(Math.round(y/3))+' cm')};
 const loop=()=>{step();paint();raf=vis?requestAnimationFrame(loop):0};
 const kick=()=>{v+=(y>0?-1:1)*7;if(still){trail=[];for(let i=0;i<Math.floor(W*.62/2.2);i++)step();paint()}};
 $('#nudge').onclick=kick;[P,K].forEach(i=>i.oninput=()=>{put('kpO',P.value);put('kdO',K.value)});
 size();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;size()}});
 if(still)kick();else new IntersectionObserver(e=>{const was=vis;vis=e[0].isIntersecting;if(vis&&!was&&!raf)loop()}).observe(cv);
}};
const which=document.body.dataset.demo;if(DEMO[which])DEMO[which]();
/* each demo shows itself once when it scrolls into view, and stops the moment the visitor takes over */
(function(){const pan=$('.panel');if(!pan||still)return;let mine=false,ts=[],raf;
 const stop=()=>{ts.forEach(clearTimeout);cancelAnimationFrame(raf);mine=true};['pointerdown','keydown','input'].forEach(n=>pan.addEventListener(n,e=>{if(e.isTrusted)stop()},true));
 const later=(f,ms)=>ts.push(setTimeout(f,ms)),tap=s=>{const b=$(s,pan);b&&b.click()};
 const slide=(id,a,ms)=>{const i=$('#'+id),b=+i.value,t0=performance.now(),go=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms)),e=k<.5?2*k*k:1-(2-2*k)**2/2;i.value=a+(b-a)*e;i.dispatchEvent(new Event('input'));if(k<1)raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)};
 const run={broadband:()=>tap('#play'),bpi:()=>slide('cut',90,2200),nap:()=>later(()=>tap('#sort'),700),nexus:()=>{tap('[data-v=chance]');later(()=>tap('[data-v=cost]'),1700);later(()=>tap('[data-v=both]'),3400)},sentinel:()=>slide('lim',35,2200),poultrify:()=>slide('heat',2,2200),eggboost:()=>{later(()=>tap('[data-v=all]'),300);later(()=>tap('[data-v=final]'),1900);later(()=>tap('[data-v=second]'),3600)},lifts:()=>{later(()=>tap('#nudge'),500)}}[which];
 if(run)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!mine)run()}},{threshold:.3}).observe($('#art')||$('#bigMap'));
})();
