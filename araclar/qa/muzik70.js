/* v70 §3 müzik denetimi: 20 dk çevrimdışı çizim (22050 Hz, tohum 7) + eski motorla karşılaştırma.
   Kullanım: node araclar/qa/muzik70.js   (smoke tam modda çağırır; çıkış kodu 0 = geçti) */
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(__dirname,'../../index.html')+'?nomenu';
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);if(process.env.DUR)await p.evaluate(d=>window.__DUR=d,process.env.DUR);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{
 const SR=22050,DUR=+(window.__DUR||1200);
 const inc=(ctx,len,fn)=>{for(let t=0;t<len;t+=4)ctx.suspend(t).then(()=>{fn(t);ctx.resume()})};
 /* yeni motor */
 const off=new OfflineAudioContext(1,SR*DUR,SR);const st=m70.make(off,off.destination,{seed:7,vol:.14});inc(off,DUR,t=>st.sched(Math.min(DUR,t+5)));
 const a=(await off.startRendering()).getChannelData(0);
 const win=SR,n=Math.floor(a.length/win),rms=[];let peak=0;
 for(let i=0;i<n;i++){let s=0;for(let j=i*win;j<(i+1)*win;j++){const v=a[j];s+=v*v;const q=Math.abs(v);if(q>peak)peak=q}rms.push(Math.sqrt(s/win))}
 const db=x=>20*Math.log10(Math.max(x,1e-9));const sil=rms.map(x=>db(x)<-70);
 const silR=sil.filter(Boolean).length/n;let run=0,maxRun=0;for(const s of sil){run=s?0:run+1;if(run>maxRun)maxRun=run}
 const play=rms.filter((x,i)=>!sil[i]);const playRms=Math.sqrt(play.reduce((s,x)=>s+x*x,0)/Math.max(1,play.length));
 /* >4 kHz enerji: 4096 örneklik pencerelerde DFT (yalnız çalan saniyeler, 60 örnek) */
 function fftE(off0){const N=4096;const re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<N;i++)re[i]=a[off0+i]*(0.5-0.5*Math.cos(2*Math.PI*i/(N-1)));
  for(let i=1,j=0;i<N;i++){let bit=N>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]]}}
  for(let len=2;len<=N;len<<=1){const ang=-2*Math.PI/len;for(let i=0;i<N;i+=len)for(let k=0;k<len/2;k++){const wr=Math.cos(ang*k),wi=Math.sin(ang*k),xr=re[i+k+len/2]*wr-im[i+k+len/2]*wi,xi=re[i+k+len/2]*wi+im[i+k+len/2]*wr;re[i+k+len/2]=re[i+k]-xr;im[i+k+len/2]=im[i+k]-xi;re[i+k]+=xr;im[i+k]+=xi}}
  let hi=0,tot=0;const cut=Math.round(4000/SR*N);for(let k=1;k<N/2;k++){const e=re[k]*re[k]+im[k]*im[k];tot+=e;if(k>=cut)hi+=e}return [hi,tot]}
 let H=0,T=0;const idx=rms.map((x,i)=>i).filter(i=>!sil[i]);for(let k=0;k<60&&idx.length;k++){const i=idx[Math.floor(k*idx.length/60)];const [h,t]=fftE(i*win);H+=h;T+=t}
 const hiR=T?H/T:0;
 const mhMax=Math.max(0,...st.sets.map(s=>Math.max(0,...Object.values(s.mh))));
 const keys=st.sets.map(s=>s.key);const keyRep=keys.some((k,i)=>i&&k===keys[i-1]);
 const setLens=st.sets.filter(s=>s.t1).map(s=>Math.round(s.t1-s.t0));
 /* boss */
 const off3=new OfflineAudioContext(1,SR*100,SR);const sb=m70.make(off3,off3.destination,{seed:7,vol:.14,boss:true,gap:false});inc(off3,100,t=>sb.sched(Math.min(100,t+5)));
 await off3.startRendering();const bossBpm=sb.sets.map(s=>s.bpm),bossOsc=[...new Set(sb.osc)];
 /* eski motor: 120 sn, aynı çıkış zinciri (MUS.out .22) */
 const off2=new OfflineAudioContext(1,SR*120,SR);let fake=0;const px=new Proxy(off2,{get:(t,k)=>k==='currentTime'?fake:(typeof t[k]==='function'?t[k].bind(t):t[k])});
 const bak={...MUS};const o2=off2.createGain();o2.gain.value=.22;o2.connect(off2.destination);Object.assign(MUS,{ctx:px,out:o2,next:.1,last:0,step:0,bar:0});
 inc(off2,120,t=>{for(;fake<Math.min(119,t+4.5);fake+=.05)window.__musTick0()});let a2;try{a2=(await off2.startRendering()).getChannelData(0)}finally{Object.assign(MUS,bak)}let s2=0;for(let i=0;i<a2.length;i++)s2+=a2[i]*a2[i];const oldRms=Math.sqrt(s2/a2.length);
 return {silR,maxRun,hiR,peakDb:db(peak),playDb:db(playRms),oldDb:db(oldRms),diff:db(oldRms)-db(playRms),mhMax,keyRep,keys,setLens,sets:st.sets.length,bossBpm,bossOsc}});
const ok=[
 ['sessizlik oranı %20–35',r.silR>=.2&&r.silR<=.35,(r.silR*100).toFixed(1)+'%'],
 ['en uzun çalma ≤ 250 sn',r.maxRun<=250,r.maxRun+' sn'],
 ['>4 kHz enerji < %3',r.hiR<.03,(r.hiR*100).toFixed(2)+'%'],
 ['tepe < −3 dBFS',r.peakDb<-3,r.peakDb.toFixed(1)+' dBFS'],
 ['çalma RMS eski motordan ≥ 4 dB düşük',r.diff>=4,r.playDb.toFixed(1)+' / eski '+r.oldDb.toFixed(1)+' dB'],
 ['4 ölçülük melodi en çok 2 kez',r.mhMax<=2,'en çok '+r.mhMax],
 ['ardışık setlerde ton farklı',!r.keyRep,r.keys.join(',')],
 ['set süresi ≤ 240 sn',r.setLens.every(x=>x<=245),r.setLens.join(',')],
 ['boss: tempo aynı aralıkta (72–84)',r.bossBpm.every(x=>x>=72&&x<=84),r.bossBpm.join(',')],
 ['boss: kare/testere dalga yok',!r.bossOsc.some(x=>x==='square'||x==='sawtooth'),r.bossOsc.join(',')],
 ['konsol hatası yok',!errs.length,errs.join(' | ')]];
let f=0;for(const [n,g,v] of ok){console.log((g?'✓':'✗')+' muzik70: '+n+' — '+v);if(!g)f++}
await b.close();process.exit(f?1:0)})();
