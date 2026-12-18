/* v81e §6.9 final müzikleri denetimi: 7 parça çevrimdışı çizilir (22050 Hz, 32 sn), her biri için
   dalga türü (kare/testere yok), 4 kHz (Teşekkürler 5,5 kHz) üstü enerji payı, ses düzeyi (RMS) ve ortak ana tema (8 ölçü) ölçülür.
   Kullanım: node araclar/qa/muzik81.js   (smoke tam modda çağırır; çıkış kodu 0 = geçti) */
const {chromium}=require('playwright');const path=require('path');
const URL=(process.env.TI_URL||'file://'+path.resolve(__dirname,'../../index.html'))+'?nomenu';
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(URL);await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{const SR=22050,DUR=32,out={};
 function fftE(a,off0,cutHz){const N=4096;const re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<N;i++)re[i]=(a[off0+i]||0)*(0.5-0.5*Math.cos(2*Math.PI*i/(N-1)));
  for(let i=1,j=0;i<N;i++){let bit=N>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]]}}
  for(let len=2;len<=N;len<<=1){const ang=-2*Math.PI/len;for(let i=0;i<N;i+=len)for(let k=0;k<len/2;k++){const wr=Math.cos(ang*k),wi=Math.sin(ang*k),xr=re[i+k+len/2]*wr-im[i+k+len/2]*wi,xi=re[i+k+len/2]*wi+im[i+k+len/2]*wr;re[i+k+len/2]=re[i+k]-xr;im[i+k+len/2]=im[i+k]-xi;re[i+k]+=xr;im[i+k]+=xi}}
  let hi=0,tot=0;const cut=Math.round(cutHz/SR*N);for(let k=1;k<N/2;k++){const e=re[k]*re[k]+im[k]*im[k];tot+=e;if(k>=cut)hi+=e}return [hi,tot]}
 for(const k of Object.keys(m81.K)){const off=new OfflineAudioContext(1,SR*DUR,SR);const st=m81.make(off,off.destination,k,{seed:81,vol:.14});for(let t=0;t<DUR;t+=4)off.suspend(t).then(()=>{st.sched(Math.min(DUR,t+5));off.resume()});
  const a=(await off.startRendering()).getChannelData(0);let s=0,pk=0;for(let i=0;i<a.length;i++){s+=a[i]*a[i];pk=Math.max(pk,Math.abs(a[i]))}const rms=20*Math.log10(Math.sqrt(s/a.length)+1e-9);
  let H=0,T=0;for(let q=0;q<24;q++){const[h,t]=fftE(a,Math.floor((q+.5)/24*(a.length-4096)),k==='cr'?5500:4000);H+=h;T+=t}
  out[k]={bpm:m81.K[k].bpm,lp:m81.K[k].lp,types:[...new Set(st.osc)].join(),rms:+rms.toFixed(1),pk:+pk.toFixed(3),hi:+(T?H/T:0).toFixed(4),mel:st.mel.slice(0,8).join('')}}
 return {out,th:m81.TH.length}});
await b.close();let bad=0;const ok=(c,m)=>{console.log((c?'✓ ':'✗ ')+m);if(!c)bad++};
const T={room:92,st:104,bo:104,cl:0,gl:80,end:60,cr:112};
for(const[k,v] of Object.entries(r.out)){
 ok(!/square|sawtooth/.test(v.types),`${k}: dalga türleri ${v.types} (kare/testere yok)`);
 ok(v.bpm===T[k],`${k}: tempo ${v.bpm} (beklenen ${T[k]})`);
 ok(v.lp<=(k==='cr'?5000:3200),`${k}: lowpass ${v.lp} Hz`);
 ok(v.hi<(k==='cr'?.03:.02),`${k}: ${k==='cr'?'5,5':'4'} kHz üstü enerji payı ${v.hi}`);
 ok(v.rms>-46&&v.rms<-14&&v.pk<.9,`${k}: RMS ${v.rms} dB, tepe ${v.pk}`);
 ok(k==='cl'||v.mel==='01234567',`${k}: ana tema ölçüleri ${v.mel||'(ritimsiz)'}`)}
ok(r.th===8,'ana tema 8 ölçü');ok(errs.length===0,'konsol hatası yok '+errs.slice(0,2).join(' | '));
console.log(bad?('KALDI '+bad):'GEÇTİ');process.exit(bad?1:0)})();
