const d=require(__dirname+'/masks.json');let seed=1;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},R=(a,b)=>a+rnd()*(b-a);
const LN3=Uint8Array.from(d.L3,c=>+c),LC3=[];for(let k=0;k<LN3.length;k++)if(LN3[k])LC3.push(k);
const E=d.EU,LN4=Uint8Array.from(E.LN,c=>+c),LC4=[];for(let k=0;k<LN4.length;k++)if(LN4[k])LC4.push(k);
function mover(player,cells,GW,GS,g){let ptr={x:400,y:225},tgt=null,tgtT=0;return dt=>{tgtT-=dt;if(!tgt||tgtT<=0||Math.hypot(tgt[0]-ptr.x,tgt[1]-ptr.y)<6){let best=null,bd=1e9;for(let q=0;q<60;q++){const k=cells[Math.floor(rnd()*cells.length)];if(g[k]>=.6)continue;const X=(k%GW)*GS+1,Y=Math.floor(k/GW)*GS+1,dd=Math.hypot(X-ptr.x,Y-ptr.y)+(player.wander?R(0,400):0);if(dd<bd){bd=dd;best=[X,Y]}}tgt=best||[R(0,800),R(0,450)];tgtT=player.hold}
 const dx=tgt[0]-ptr.x,dy=tgt[1]-ptr.y,L=Math.hypot(dx,dy)||1,s=Math.min(L,player.speed*dt);ptr.x+=dx/L*s;ptr.y+=dy/L*s;return ptr}}
function stage3(cfg,player,sd){seed=sd;const {GW,GH}=d,LN=LN3,N=GW*GH,landN=LC3.length,g=new Float32Array(N),gb=new Float32Array(N);
 const dep=(X,Y,r,v)=>{const ci=X/2,cj=Y/2,rr=r/2;for(let j=Math.max(0,Math.floor(cj-rr));j<=Math.min(GH-1,Math.ceil(cj+rr));j++)for(let i=Math.max(0,Math.floor(ci-rr));i<=Math.min(GW-1,Math.ceil(ci+rr));i++){const k=j*GW+i;if(LN[k]&&(i-ci)**2+(j-cj)**2<=rr*rr&&g[k]<v)g[k]=v}};
 const sq=d.sq.map(([x,y])=>({x,y,on:0,r:0})),fe=d.fe.map(([ax,ay,bx,by],q)=>({ax,ay,bx,by,u:(q*.37)%1,dr:1,v:R(12,18)}));if(cfg.home)dep(d.home[0],d.home[1],cfg.home,1);
 const mv=player?mover(player,LC3,GW,2,g):null;let t=0,dt=1/60,sqT=0,pT=0,tick=0,hT=0,frac=0,out={},first=null,deps=0;
 while(t<cfg.cap){t+=dt;sqT-=dt;if(sqT<=0){sqT=cfg.sqT;const q=sq.find(s=>!s.on);if(q){q.on=1;q.r=4}}for(const q of sq)if(q.on){q.r=Math.min(40,q.r+dt*2.2);dep(q.x,q.y,q.r,1)}
  for(const f of fe){const L=Math.hypot(f.bx-f.ax,f.by-f.ay)||1;f.u+=f.dr*f.v*dt/L;if(f.u>1||f.u<0){f.u=Math.max(0,Math.min(1,f.u));f.dr=-f.dr;dep(f.u>.5?f.bx:f.ax,f.u>.5?f.by:f.ay,16,1)}}
  if(mv&&player.active(t)){const ptr=mv(dt);pT-=dt;if(pT<=0){pT=cfg.pI;let q=null,bd=34;sq.forEach(s=>{const dd=Math.hypot(s.x-ptr.x,s.y-ptr.y);if(dd<bd){bd=dd;q=s}});if(q){q.on=1;q.r=Math.min(40,(q.r||0)+1.4)}if(cfg.pAlways||!q){dep(ptr.x+R(-cfg.j,cfg.j),ptr.y+R(-cfg.j,cfg.j),R(cfg.r0,cfg.r1),cfg.pv);deps++}}}
  if(t>(cfg.help||35)){hT-=dt;if(hT<=0){hT=.18;const k=LC3[Math.floor(rnd()*landN)];dep((k%GW)*2+1,Math.floor(k/GW)*2+1,16,1)}}
  tick+=dt;if(tick>=.1){tick=0;let cnt=0;for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=j*GW+i;if(!LN[k])continue;const v=g[k];if(v>=1){gb[k]=1;cnt++;continue}let m=0;if(i>0)m=Math.max(m,g[k-1]);if(i<GW-1)m=Math.max(m,g[k+1]);if(j>0){m=Math.max(m,g[k-GW]);if(i>0&&i<GW-1)m=Math.max(m,.7*g[k-GW-1],.7*g[k-GW+1])}if(j<GH-1){m=Math.max(m,g[k+GW]);if(i>0&&i<GW-1)m=Math.max(m,.7*g[k+GW-1],.7*g[k+GW+1])}let nv=v;if(m>=.6)nv=Math.min(1,v+(cfg.gr||.12)*m);gb[k]=nv;if(nv>=.6)cnt++}g.set(gb);frac=cnt/landN;
   for(const s of [3,5,10,15,20,30])if(Math.abs(t-s)<.051&&out['f'+s]==null)out['f'+s]=+frac.toFixed(3);if(frac>=cfg.end&&first==null){first=t;break}}}
 out.end=first?+first.toFixed(1):cfg.cap;out.by=first?'doluluk':'süre';out.dps=+(deps/Math.max(1,t)).toFixed(1);return out}
function stageEU(cfg,player,sd,frac3){seed=sd;const GW=E.GW,GH=E.GH,LN=LN4,N=GW*GH,LI=LC4,landN=LI.length,g=new Float32Array(N),gb=new Float32Array(N),RN=new Float32Array(N);for(let i=0;i<N;i++)RN[i]=.1+.22*rnd()**2;
 const dep=(X,Y,r,v)=>{const ci=X/3,cj=Y/3,rr=r/3;for(let j=Math.max(0,Math.floor(cj-rr));j<=Math.min(GH-1,Math.ceil(cj+rr));j++)for(let i=Math.max(0,Math.floor(ci-rr));i<=Math.min(GW-1,Math.ceil(ci+rr));i++){const k=j*GW+i;if(LN[k]&&(i-ci)**2+(j-cj)**2<=rr*rr&&g[k]<v)g[k]=v}};
 dep(E.ist[0],E.ist[1],cfg.start(frac3),1);const mv=player?mover(player,LI,GW,3,g):null;let t=0,dt=1/60,aT=.3,pT=0,tick=0,hT=0,frac=0,out={},first=null;
 while(t<cfg.cap){t+=dt;aT-=dt;if(aT<=0){aT=R(.25,.4);let k,q=0;do{k=LI[Math.floor(rnd()*landN)];q++}while(cfg.near&&t<cfg.near&&Math.hypot((k%GW)*3-E.ist[0],Math.floor(k/GW)*3-E.ist[1])>250&&q<50);dep((k%GW)*3+1,Math.floor(k/GW)*3+1,R(6,10),1)}
  if(mv&&player.active(t)){const ptr=mv(dt);pT-=dt;if(pT<=0){pT=cfg.pI;dep(ptr.x+R(-5,5),ptr.y+R(-5,5),R(cfg.r0,cfg.r1),1)}}
  if(t>35){hT-=dt;if(hT<=0){hT=.18;const k=LI[Math.floor(rnd()*landN)];dep((k%GW)*3+1,Math.floor(k/GW)*3+1,18,1)}}
  tick+=dt;if(tick>=.1){tick=0;let cnt=0;for(const k of LI){const v=g[k];if(v>=1){gb[k]=1;cnt++;continue}const i=k%GW,j=(k/GW)|0;let m=0;if(i>0)m=Math.max(m,g[k-1]);if(i<GW-1)m=Math.max(m,g[k+1]);if(j>0)m=Math.max(m,g[k-GW]);if(j<GH-1)m=Math.max(m,g[k+GW]);let nv=v;if(m>=.6)nv=Math.min(1,v+m*RN[k]);gb[k]=nv;if(nv>=.6)cnt++}g.set(gb);frac=cnt/landN;
   for(const s of [3,5,10,15,20,30])if(Math.abs(t-s)<.051&&out['f'+s]==null)out['f'+s]=+frac.toFixed(3);if(frac>=.75&&first==null){first=t;break}}}
 out.end=first?+first.toFixed(1):cfg.cap;out.by=first?'doluluk':'süre';return out}
const P={hizli:{active:()=>true,speed:400,hold:.6},rahat:{active:t=>Math.floor(t/4)%2===0,speed:250,hold:1.2,wander:1},yok:null};
const C3={v84:{sqT:1.5,pI:.12,r0:3,r1:3,pv:.8,j:0,pAlways:0,cap:42,end:.7},v85:{sqT:.9,pI:.04,r0:6,r1:10,pv:1,j:5,pAlways:1,cap:42,end:.7},v86:{sqT:.9,pI:.03,r0:8,r1:12,pv:1,j:6,pAlways:1,cap:42,end:.7,home:10}};
const CE={v85:{pI:.04,r0:9,r1:13,cap:38,start:()=>12,near:0},v86:{pI:.03,r0:10,r1:14,cap:38,start:f=>8+14*f,near:10}};
const avg=(a,k)=>{const x=a.map(o=>o[k]).filter(v=>v!=null);return x.length?+(x.reduce((s,v)=>s+v,0)/x.length).toFixed(3):'-'};
const row=(...c)=>console.log('| '+c.join(' | ')+' |');const SD=[1,2,3,4,5];const mode=process.argv[2]||'all';
if(mode==='all'||mode==='a'){console.log('\n### A');for(const v of ['v84','v85','v86'])for(const p of ['hizli','rahat','yok']){const a=SD.map(sd=>stage3(C3[v],P[p],sd));row('İstanbul',v,p,avg(a,'f3'),avg(a,'f5'),avg(a,'f10'),avg(a,'f20'),avg(a,'end'),avg(a,'dps'))}
 for(const v of ['v85','v86'])for(const p of ['hizli','rahat','yok']){const a=SD.map(sd=>stageEU(CE[v],P[p],sd,.72));row('Avrupa',v,p,avg(a,'f3'),avg(a,'f5'),avg(a,'f10'),avg(a,'f20'),avg(a,'end'),'-')}}
if(mode==='all'||mode==='b'){console.log('\n### B');const V3={'v86':C3.v86,'A yardım 20 sn':{...C3.v86,help:20},'B meydan 0,6 sn':{...C3.v86,sqT:.6},'C büyüme 0,16':{...C3.v86,gr:.16},'D A+B':{...C3.v86,help:20,sqT:.6},'E A+B+C':{...C3.v86,help:20,sqT:.6,gr:.16}};
 for(const [n,c] of Object.entries(V3))for(const p of ['hizli','rahat','yok']){const a=SD.map(sd=>stage3(c,P[p],sd));row(n,p,avg(a,'f3'),avg(a,'f5'),avg(a,'f10'),avg(a,'f20'),avg(a,'end'))}}
if(mode==='all'||mode==='c'){console.log('\n### C');const VE={'v86 yakın 10 sn':CE.v86,'yakın 5 sn':{...CE.v86,near:5},'yakın yok':{...CE.v86,near:0}};
 for(const [n,c] of Object.entries(VE))for(const p of ['hizli','rahat','yok']){const a=SD.map(sd=>stageEU(c,P[p],sd,.72));row(n,p,avg(a,'f3'),avg(a,'f5'),avg(a,'f10'),avg(a,'end'))}
 for(const f of [.3,.5,.72,.9]){const a=SD.map(sd=>stageEU(CE.v86,P.yok,sd,f));row('frac3='+f,'r='+(8+14*f).toFixed(1),avg(a,'f3'),avg(a,'f5'),avg(a,'end'))}}
