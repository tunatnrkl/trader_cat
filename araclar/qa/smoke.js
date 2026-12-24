// Kullanım: node smoke.js   (tek komut: testler + konsol hataları + kayıt/eski kayıt/ses + TR/EN taşma taraması + ekran görüntüleri)
const {chromium,open,play,DIR}=require('./lib');
const R=[];const add=(n,ok,d)=>{R.push([n,ok,d||'']);console.log((ok?'GEÇTİ ':'KALDI ')+n+(d?' :: '+d:''))};
 // zemin resim/ayrı katmansa kontrast ekrandaki pikselden ölçülür (öğe kutusunun ortanca rengi zemindir)
 const pxCr=async(w,q)=>{const c=await w.evaluate(q=>{const r=document.querySelector(q).getBoundingClientRect();return {x:r.left,y:r.top,width:r.width,height:r.height}},q),d=(await w.screenshot({clip:c})).toString('base64');return w.evaluate(async([q,d])=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const v=document.createElement('canvas');v.width=i.width;v.height=i.height;const x=v.getContext('2d');x.drawImage(i,0,0);const a=x.getImageData(0,0,v.width,v.height).data,L=(r,g,b)=>{const f=[r,g,b].map(k=>{k/=255;return k<=.03928?k/12.92:Math.pow((k+.055)/1.055,2.4)});return .2126*f[0]+.7152*f[1]+.0722*f[2]},l=[];for(let k=0;k<a.length;k+=4)l.push(L(a[k],a[k+1],a[k+2]));l.sort((m,n)=>m-n);const z=l[l.length>>1],t=L(...getComputedStyle(document.querySelector(q)).color.match(/[\d.]+/g).map(Number));return +((Math.max(z,t)+.05)/(Math.min(z,t)+.05)).toFixed(2)},[q,d])};
const OVF=()=>{const o=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')return;
 if(e.tagName==='CANVAS'||e.children.length||!e.childNodes.length)return;if(!/\S/.test(e.textContent))return;
 if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0&&!e.classList.contains('info')&&!['scroll','auto'].includes(cs.overflowX))o.push((e.id?'#'+e.id:e.tagName+'.'+String(e.className).slice(0,25))+' '+e.scrollWidth+'>'+e.clientWidth+' "'+e.textContent.trim().slice(0,30)+'"')});
 return o.slice(0,15)};
const TR=/[çğıöşüÇĞİÖŞÜ]/;
/* v98: parçalı koşu — aynı kontroller SMOKE_N (vars. 2) süreçte; süre ölçen testler yük altında düşebilir, bu yüzden düşen ya da
   yarıda kalan her blok sonra TEK BAŞINA yeniden koşar ve yalnız o sonuç geçerlidir. SMOKE_N=1 eski tek süreç; SMOKE_ONLY=3,7 yalnız o bloklar. */
const PART=process.env.SMOKE_PART,ONLY=process.env.SMOKE_ONLY,NP=PART?+PART.split('/')[1]:Math.max(1,+process.env.SMOKE_N||2),IP=PART?+PART.split('/')[0]:0;
const PICK=ONLY?ONLY.split(',').map(x=>x.includes('/')?x.split('/').map(Number):+x):null;   /* "i/n/k": i. parçanın k ve sonrası (yarıda kalan) */
let SQ=0;const SH=()=>{const q=SQ++,on=PICK?PICK.some(x=>Array.isArray(x)?q%x[1]===x[0]&&q>=x[2]:x===q):q%NP===IP;if(on)console.log('@BLOK '+q);return on};
if(!PART&&!ONLY&&NP>1){const {spawn}=require('child_process');const t0=Date.now(),B={};
 const run=env=>new Promise(res=>{let o='';const c=spawn('node',[__filename],{env:Object.assign({},process.env,env)});c.stdout.on('data',d=>{o+=d});c.stderr.on('data',d=>{o+=d});c.on('close',code=>{let q=-1;const got={};
  o.split('\n').forEach(x=>{const m=x.match(/^@BLOK (\d+)/);if(m){q=+m[1];got[q]=[];return}if(/^(GEÇTİ|KALDI) /.test(x)&&got[q])got[q].push(x)});const ok=!code&&/\nÖZET: /.test(o);if(!ok){(got[q<0?0:q]=got[q<0?0:q]||[]).push('KALDI Blok '+q+' yarıda kaldı :: '+o.slice(-400).replace(/\n/g,' '))}Object.assign(B,got);res({ok,q})})});
 (async()=>{const P=await Promise.all(Array.from({length:NP},(_,i)=>run({SMOKE_PART:i+'/'+NP})));const again=[];
  P.forEach((r,i)=>{if(!r.ok)again.push(i+'/'+NP+'/'+Math.max(0,r.q))});Object.keys(B).forEach(k=>{if(B[k].some(x=>x.startsWith('KALDI')))again.push(k)});
  let tk=0;if(again.length){again.filter(k=>!k.includes('/')).forEach(k=>B[k].filter(x=>x.startsWith('KALDI')).forEach(x=>console.log('YÜK ALTINDA düştü, tek başına yeniden: blok '+k+' '+x.slice(6,160))));const t=await run({SMOKE_ONLY:again.join(',')});tk=again.length;if(!t.ok)console.log('Tek başına koşu yarıda kaldı: blok '+t.q)}
  const all=Object.keys(B).sort((a,b)=>a-b).flatMap(k=>B[k]),bad=all.filter(x=>x.startsWith('KALDI'));all.forEach(x=>console.log(x));
  console.log('\nÖZET: '+(all.length-bad.length)+'/'+all.length+' geçti; kalan: '+bad.length+' ('+Math.round((Date.now()-t0)/1000)+' sn, '+NP+' süreç, yeniden: '+tk+')');bad.forEach(x=>console.log(' - '+x.slice(6)))})()}
else (async()=>{const b=await chromium.launch();
 /* yapay zeka işi gibi görünen izler (CLAUDE.md yasak listesi); v106 ve v108 kullanır */
 const BAN=`(()=>{const bad=[],V=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0},R=document.querySelector('#stage');
   document.querySelectorAll('.kn75,.pg75,.rc-tag,.cf77i,.he103,[data-hb103],.r103,.hi103 nav').forEach(e=>V(e)&&bad.push('eski iz '+e.className));
   const tw=document.createTreeWalker(R,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){const t=n.nodeValue,e=n.parentElement;if(!t.trim()||!e||!V(e)||/^(STYLE|SCRIPT|TEXTAREA)$/.test(e.tagName))continue;const c=getComputedStyle(e);if(/ · /.test(t))bad.push('nokta: '+t.trim().slice(0,40));if(/[→›»]\\s*$/.test(t)&&e.closest('button'))bad.push('oklu düğme: '+t.trim().slice(0,30));if(c.textTransform==='uppercase'&&t.trim().length>3&&!e.closest('#rsum .fis63,.f63'))bad.push('büyük harf: '+t.trim().slice(0,30));if(parseFloat(c.letterSpacing)>1.2)bad.push('aralıklı: '+t.trim().slice(0,30));if(/Inter\\b/.test(c.fontFamily))bad.push('Inter: '+t.trim().slice(0,20))}
   R.querySelectorAll('div,li,section,article,button,p').forEach(e=>{if(!V(e))return;const c=getComputedStyle(e),l=parseFloat(c.borderLeftWidth);if(l>=3&&c.borderLeftStyle==='solid'&&parseFloat(c.borderRightWidth)<=1&&parseFloat(c.borderTopWidth)<=1&&e.offsetWidth>30)bad.push('sol şerit: '+(e.id||e.className))});return [...new Set(bad)]})()`;
 if(SH()){ // 1) yükleme + testler
 let p=await open(b,{});add('Sayfa yüklenirken konsol hatası yok',p.errs.length===0,p.errs.join(' | '));
 const t=await p.evaluate(()=>{const o={};for(const f of ['runTradeTests','runBobbyTests','runBobbyE2E','runJackpotTests','runPrestigeTests']){try{let x=window[f]();for(let i=0;i<4&&f==='runBobbyE2E'&&!x.ok&&x.n===0;i++)x=window[f]();o[f]=x.ok}catch(e){o[f]='EXC '+e.message}}try{const r=runRobotE2E(16,1);o.runRobotE2E=r&&r['Formül doğru']&&r['Tur toplamı = nakit değişimi']}catch(e){o.runRobotE2E='EXC '+e.message}return o});
 for(const k in t)add(k,t[k]===true,String(t[k]));
 // 2) menü + oyuna geçiş, para kaydı, ses, yenileme
 await play(p);
 await p.evaluate(()=>{S.fix=1;S.cash=D(1234);S.rob=1;S.set.snd=0;S.set.mus=0;save()});
 await p.reload();await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>({cash:String(S.cash),snd:S.set.snd,mus:S.set.mus,rob:S.rob,fix:S.fix}));
 add('Yenileme sonrası para/ilerleme korunuyor',r.cash==='12340000'&&r.rob===1&&r.fix===1,JSON.stringify(r));
 add('Ses/müzik kapalı ayarı kayıttan sonra korunuyor',r.snd===0&&r.mus===0,JSON.stringify(r));
 // 3) eski kayıt benzetimi
 const keys=['rb','rl','rlv','set','hist','co','open','cl','ll','tc','tcOn','al','bc','bl','en','enT','rev','tot','lc','stp','view','robOn','autoOn','cos','tree','rs','runs'];
 for(const k of keys){const q=await open(b,{});await q.evaluate(()=>{S.fix=1;S.cash=D(50);save()});
  await q.evaluate(k=>{const j=JSON.parse(localStorage.getItem('trading-idle-save'));delete j[k];localStorage.setItem('trading-idle-save',JSON.stringify(j))},k);
  await q.reload();await q.waitForTimeout(900);await play(q);await q.waitForTimeout(500);
  const ok=await q.evaluate(()=>typeof S==='object'&&S.cash!==undefined&&Array.isArray(S.open)&&Array.isArray(S.rb)&&S.set&&Array.isArray(S.co)&&Array.isArray(S.hist));
  add('Eski kayıt: alan silindi -> '+k,ok&&q.errs.length===0,q.errs.slice(0,2).join(' | '));await q.context().close()}
 await p.context().close();
 }
 // 3b) v62 prestij: ikram satırı (görünür) → al → masaya iner → kaba ver → Pati dökmeden önce kaydedilir → Koşu Özeti → ağaç → düğüm al → Sıfırla → yeni koşu; bant başlıkla çakışmaz
 if(SH()){const q=await open(b,{q:'?nomenu'});
  const r1=await q.evaluate(()=>{S.fix=1;S.shopOn=1;S.shopIntro=1;for(let i=0;i<5;i++)S.open[i]=1;S.cash=ITEMP[0]*2n;S.stp=needF(S.pr,E);S.rs={};G.cat=0;ui();layersOff();
   const row=document.querySelector('#list [data-food="1"]'),lr=document.querySelector('#list').getBoundingClientRect(),rr=row&&row.getBoundingClientRect();
   const vis=!!rr&&rr.top>=lr.top-1&&rr.bottom<=lr.bottom+1,name=row?row.textContent:'',price=cp(FOOD);
   buyFood(document.querySelector('#list .fbuy'));const bought=S.food===1;giveTreat();
   let saved=null;try{saved=JSON.parse(localStorage.getItem('trading-idle-save'))}catch(e){}
   return {fu:S.fu,vis,name:name.slice(0,30),price,bought,pz:!!S.pz,pati:S.pati,savedPz:!!(saved&&saved.pz),gift:S.tree.ot1}});
  add('Prestij: Taze Su satırı görünür alanda, fiyat $24M (v105; H5, L4)',r1.vis&&/Taze Su|Fresh Water/.test(r1.name)&&r1.price==='24M',JSON.stringify(r1));
  add('Prestij: ikram alınır, masaya iner, kaba verilir; Pati ve pz dökmeden önce kaydedilir; Sadık Dost hediye',r1.bought&&r1.pz&&r1.savedPz&&r1.pati>=1&&r1.gift===1,JSON.stringify(r1));
  await q.waitForTimeout(4600);
  const r2=await q.evaluate(()=>{const sum=!!document.querySelector('#rsum.on');rsFinish();document.querySelector('#rsum [data-rsgo]').click();const tree=!!document.querySelector('#ptree.on [data-tn2="tc2"]')&&document.querySelectorAll('#ptree [data-tn2]').length>=40;
   const p0=S.pati;TRSEL2='tc2';openTree(true);document.querySelector('#ptree [data-tbuy2]').click();const bought=S.tree.tc2===1&&S.pati===p0-tnode2('tc2').c[0];
   document.querySelector('#ptree [data-rspc]').click();document.querySelector('#ptree [data-rspy]').click();const resp=!S.tree.tc2&&S.pati===p0&&S.tree.ot1===1;
   TRSEL2='tc2';openTree(true);document.querySelector('#ptree [data-tbuy2]').click();document.querySelector('#ptree [data-tgo]').click();
   return {sum,tree,bought,resp,pr:S.pr,open:S.open.filter(Boolean).length,ll:S.ll[1],g:E.g,v:S.v,need:String(stageNeed())}});
  add('Prestij: Koşu Özeti → ağaç (≥ 40 düğüm) → düğüm alınır → Sıfırla iade eder → yeni koşu',r2.sum&&r2.tree&&r2.bought&&r2.resp&&r2.pr===1&&r2.open===1&&r2.ll===1&&r2.g>1.14&&r2.v===53&&r2.need!=='null',JSON.stringify(r2));
  await q.waitForTimeout(300);
  const ov=await q.evaluate(()=>{const sc=document.querySelector('.swrap').getBoundingClientRect(),hit=(a,c)=>a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1;const bs=[...document.querySelectorAll('#bn .bn')].map(e=>e.getBoundingClientRect());
   const btn=[...document.querySelectorAll('#stage button')].filter(e=>e.offsetParent&&!e.closest('#bn')).map(e=>e.getBoundingClientRect()).filter(r=>r.width>0);return {n:bs.length,scr:bs.filter(b=>hit(b,sc)).length,btn:bs.reduce((k,b)=>k+btn.filter(c=>hit(b,c)).length,0)}});
  add('v75 bildirim sağ üstte: monitör ekranı ve düğmelerle kesişmez (H6)',ov.n>0&&ov.scr===0&&ov.btn===0,JSON.stringify(ov));
  await q.reload();await q.waitForTimeout(1000);
  const r3=await q.evaluate(()=>({pr:S.pr,tc2:S.tree.tc2,ot1:S.tree.ot1,v:S.v,patib:!!document.querySelector('#patib')}));add('Prestij kayıtta korunuyor (v53)',r3.pr===1&&r3.tc2===1&&r3.ot1===1&&r3.v===53&&!r3.patib,JSON.stringify(r3));
  add('Prestij akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 if(SH()){const old=JSON.stringify({v:49,cash:'5600000000000n',lc:'5600000000000n',tot:'9000000000000n',stp:'0n',fix:1,shopOn:1,open:[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],co:[1,1,0,0],cl:Array(20).fill(1),ll:Array(20).fill(1),rob:1,rlv:[10,3,1,1],rl:[9,2,1,1],rb:[],hist:[],set:{mk:1,lb:1,snd:0,mus:0},rev:{},pm95:1});   /* v95: eski göç testi yeni Pati ölçeğinden yalıtılır */
  const q=await open(b,{q:'?nomenu',save:old});
  const r=await q.evaluate(()=>({pr:S.pr,pati:S.pati,v:S.v,ot1:S.tree.ot1,cash:String(S.cash),rl:S.rl.join(','),zen:String(COINS[6].p)}));
  add('Eski kayıt (v49): PRMIG + v51 göçü + v52 telafisi (koşu 2, 43+65 Pati, Sadık Dost), para ölçeklenir',r.pr===1&&r.pati===108&&r.v===53&&r.ot1===1&&BigInt(r.cash)<5600000000000n&&r.rl==='5,2,1,1',JSON.stringify(r));
  add('Eski kayıt dönüşümünde konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3b2) v50 → v51 göçü (L29): koşu 2, eski ağaçta harcanmış Pati, dükkan açık, 3 eşya + sticker
 if(SH()){const q=await open(b,{q:'?nomenu'});
  await q.evaluate(()=>{S.fix=1;S.shopOn=1;S.pr=1;S.runs=[{r:0,ms:1,pts:10}];S.pati=4;S.patiT=14;S.tree={t1:1,a1:1,m1:2};S.cos={shop:1,own:{kfular:1,dfular:1,bgece:1,spati:1},eq:{cat:'kfular',dog:'dfular',bowl:'bgece',bg:'',th:''},stk:[{id:'spati',x:.5,y:.9,r:3}]};S.pz=0;
   const j=JSON.parse(JSON.stringify(S,(k,v)=>typeof v==='bigint'?v+'n':v));j.v=50;j.pm95=1;['js','ss','dth','dthr','rj','mj','asi','tpo','sbn'].forEach(k=>delete j[k]);localStorage.setItem('trading-idle-save',JSON.stringify(j))});
  await q.reload();await q.waitForTimeout(2800);
  const r=await q.evaluate(()=>({v:S.v,pati:S.pati,patiT:S.patiT,tree:JSON.stringify(S.tree),eq:S.cos.eq.cat+','+S.cos.eq.dog+','+S.cos.eq.bowl,own:Object.keys(S.cos.own).length,stk:S.cos.stk.length,dth:S.dth,asi:S.asi,band:[...document.querySelectorAll('#bn .bn')].map(e=>e.textContent).concat((G.bq68||[]).map(x=>x[0]+' '+x[1])).some(x=>/yenilendi|updated/.test(x)),mig:S.migB===undefined}));
  add('Kayıt göçü v50 → v51: 43 Pati + Sadık Dost, eski ağaç silinir, kozmetik aynen, bant bir kez',r.v===53&&r.pati===43&&r.patiT===43&&r.tree.includes('"ot1":1')&&!/"(t1|a1|m1)"/.test(r.tree)&&r.eq==='kfular,dfular,bgece'&&r.own===4&&r.stk===1&&r.dth===0&&r.asi===1&&r.band&&r.mig,JSON.stringify(r));
  await q.reload();await q.waitForTimeout(2800);const r2=await q.evaluate(()=>({pati:S.pati,band:[...document.querySelectorAll('#bn .bn')].some(e=>/yenilendi|updated/.test(e.textContent))}));
  add('Göç ikinci yüklemede tekrarlanmaz',r2.pati===43&&!r2.band,JSON.stringify(r2));
  add('Göçte konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3c) Pati Dükkanı (EK P fiyatları): aç, al, giy, sticker yerleştir; yenileme ve yeni koşuda korunur; tema/oda uygulanır
 if(SH()){const q=await open(b,{q:'?nomenu'});
  const r1=await q.evaluate(()=>{S.fix=1;S.shopOn=1;S.pr=1;S.patiT=130;S.pati=130;S.bp=130;econSync();openTree(true,'shop');document.querySelector('#ptree [data-shopopen]').click();const open=S.cos.shop===1&&!!document.querySelector('#pdukkan');
   const buy=id=>{CTAB=cosOf(id).c;openTree(true);const x=document.querySelector('#ptree [data-cbuy="'+id+'"]');x&&x.click()};buy('ktac');buy('dfular');buy('baltin');buy('tnane');buy('rorman');buy('sroket');
   return {open,pati:S.pati,bp:S.bp,eq:JSON.stringify(S.cos.eq),stk:S.cos.stk.length,th:document.documentElement.dataset.th,bg:document.documentElement.dataset.bg,sticker:!!document.querySelector('#stkl .stk'),edit:document.documentElement.classList.contains('stkedit')}});
  add('Dükkan: 1 Pati ile açılır (v95), eşya puanla alınır ve giyilir (Pati değişmez), sticker yerleşir, tema/oda uygulanır',r1.open&&r1.pati===129&&r1.bp===130-0-38-5-28-8-10-5&&r1.eq.includes('ktac')&&r1.eq.includes('dfular')&&r1.eq.includes('baltin')&&r1.stk===1&&r1.th==='tnane'&&r1.bg==='rorman'&&r1.sticker&&r1.edit,JSON.stringify(r1));
  await q.evaluate(()=>{stkEdit(false);save()});await q.reload();await q.waitForTimeout(1000);
  const r2=await q.evaluate(()=>({eq:S.cos.eq.cat,stk:S.cos.stk.length,th:document.documentElement.dataset.th,dk:!!document.querySelector('#pdukkan')}));
  add('Dükkan: yenilemede kozmetik korunur',r2.eq==='ktac'&&r2.stk===1&&r2.th==='tnane'&&r2.dk,JSON.stringify(r2));
  const r3=await q.evaluate(()=>{S.pz={r:1,stars:{j:0,s:0,max:10,pj:0,ps:0},jp:0,gm:0,base:20,ach:[],achP:8,tot:20,ms:0,coins:10};newRun();return {pr:S.pr,eq:S.cos.eq.cat,own:Object.keys(S.cos.own).length,shop:S.cos.shop}});
  add('Dükkan: yeni koşuda kozmetik korunur',r3.pr===2&&r3.eq==='ktac'&&r3.own===6&&r3.shop===1,JSON.stringify(r3));
  add('Dükkan akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3d) v63 sprite'lar: kedi ve Bobby 64×64, kedi yalnız kendi paletini kullanır, formalar çizilir
 if(SH()){const q=await open(b,{q:'?nomenu'});
  const r=await q.evaluate(()=>{const p=paletDenetim3();const c=catGrid3({}),d=dogGrid3({});const kit=['fsb','fsl','fbm','fkb','fsk'].every(k=>{const g=catGrid3({_kit:k}),h=dogGrid3({_kit:k});return JSON.stringify(g.a)!==JSON.stringify(c.a)&&JSON.stringify(h.a)!==JSON.stringify(d.a)});return {ok:p.gecti,w:[c.w,c.h,d.w,d.h].join(','),kit,dis:JSON.stringify([p.kedi.paletDisi,p.kopek.paletDisi])}});
  add('v63 sprite: 64×64, palet dışı renk yok, 5 forma çizilir',r.ok&&r.w==='64,64,64,64'&&r.kit,JSON.stringify(r));
  add('v63 sprite akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3e) v63 formalar + hakem + rozet; sticker yalnız çerçevede (ekranın üstüne bırakılsa da çerçeveye kayar)
 if(SH()){const q=await open(b,{q:'?nomenu'});
  await q.evaluate(()=>{S.fix=1;S.shopOn=1;S.pr=1;S.patiT=300;S.pati=300;S.bp=300;S.cos.shop=1;S.pz={r:1,stars:{j:0,s:0,max:10,pj:0,ps:0},jp:0,gm:0,base:20,ach:[],achP:8,tot:20,ms:0,coins:10};econSync();CTAB='kit';openTree(true,'shop');document.querySelector('#ptree [data-cbuy="fsk"]').click()});
  const r1=await q.evaluate(()=>{const ask=!!document.querySelector('#kitask [data-kaok]'),pre=S.bp;document.querySelector('[data-kaok]').click();document.querySelector('#ptree [data-kw="dog"][data-kid="fsk"]').click();return {ask,paid:pre-S.bp,cat:S.cos.eq.catKit,dog:S.cos.eq.dogKit}});
  add('v63 forma: Sarı-Kırmızı alınırken hakem uyarısı, alınınca kediye giyer, Bobby\'ye de giyilir',r1.ask&&r1.paid===30&&r1.cat==='fsk'&&r1.dog==='fsk',JSON.stringify(r1));
  await q.evaluate(()=>closeTree());await q.waitForTimeout(3600);
  const r2=await q.evaluate(()=>{const c=$('#refc'),cr=c&&c.getBoundingClientRect(),ct=$('#catc').getBoundingClientRect();return {on:REF.on,ph:REF.ph,vis:!!c&&c.style.display==='block',right:cr&&cr.right>ct.left+ct.width*.5}});
  await q.evaluate(()=>{S.cos.eq.catKit='';});await q.waitForTimeout(2600);
  const r3=await q.evaluate(()=>({on:REF.on}));
  add('v63 hakem: forma kedideyken sağdan gelir, çıkarılınca gider',r2.on&&r2.ph==='idle'&&r2.vis&&r2.right&&!r3.on,JSON.stringify([r2,r3]));
  await q.evaluate(()=>{S.cos.own.rsl=1;S.cos.stk=[{id:'rsl',x:.5,y:.5,r:0}];stkMigrate()});await q.waitForTimeout(500);
  const r4=await q.evaluate(async()=>{const Z=stkZones(),s=S.cos.stk[0],p={x:s.x*Z.W,y:s.y*Z.H},sc=Z.scr;
   const el=document.querySelector('#stkl .stk'),er=el.getBoundingClientRect(),mr=$('#mon').getBoundingClientRect(),scr=$('#mon .swrap').getBoundingClientRect();
   const inter=!(er.right<=scr.left||er.left>=scr.right||er.bottom<=scr.top||er.top>=scr.bottom);return {z:s.z,inter,svg:!!el.querySelector('svg')}});
  add('v63 sticker: ekrandaki sticker çerçeveye taşınır, ekranla kesişmez',!r4.inter&&!!r4.z&&r4.svg,JSON.stringify(r4));
  add('v63 forma/sticker akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3f) v63 monitör–duvar kontrastı (6 oda, ≥ 2:1) ve kedi/Bobby aynı piksel ölçeği
 if(SH()){const q=await open(b,{q:'?nomenu'});
  const r=await q.evaluate(async()=>{const lum=h=>{const c=h.trim().replace('#','');const v=[0,2,4].map(i=>parseInt(c.substr(i,2),16)/255).map(x=>x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4));return .2126*v[0]+.7152*v[1]+.0722*v[2]};
   const out={};for(const bg of ['','rbordo','rorman','rkomur','rokyanus','rgunbatimi']){document.documentElement.dataset.bg=bg;const cs=getComputedStyle(document.documentElement),f=lum(cs.getPropertyValue('--mon-face-1')),w=lum(cs.getPropertyValue('--room-1'));out[bg||'gece']=+((Math.max(f,w)+.05)/(Math.min(f,w)+.05)).toFixed(2)}
   document.documentElement.dataset.bg='';S.rob=1;ui();await new Promise(r=>setTimeout(r,600));artFit();return {k:out,cat:$('#catc').style.width,dog:$('#dogc').style.width}});
  add('v63 monitör kasası her odada duvardan ayrışır (≥ 2:1)',Object.values(r.k).every(v=>v>=2),JSON.stringify(r.k));
  add('v64 kedi ve Bobby aynı görünür boyda (kedi 53/60 ölçek)',!!r.cat&&Math.abs(parseFloat(r.cat)*60/64-parseFloat(r.dog)*53/64)<1,r.cat+' / '+r.dog);
  await q.context().close()}
 // 3g) GERÇEK tıklama akışı (v63 hatası: programatik .click() hit-test'i atlıyordu): fiş → ağaç → düğüm seç → satın al → dükkân aç → ürün al
 if(SH()){for(const [nm,ctx] of [['masa',{viewport:{width:1600,height:900}}],['tel',{viewport:{width:844,height:390},isMobile:true,hasTouch:true}]]){
  const q=await open(b,{ctx,q:'?nomenu'});const go=async s=>{try{await (ctx.hasTouch?q.tap(s,{timeout:2500}):q.click(s,{timeout:2500}));return true}catch(e){return false}};
  await q.evaluate(()=>{S.fix=1;S.introDone=1;S.hintOff=1;S.shopOn=1;S.pr=1;S.runs=[{r:0,ms:1,pts:15}];S.tree={ot1:1,g1:1};S.pati=60;S.patiT=60;S.cos.shop=0;S.bp=100;   /* v79: başarım puanı elle alınır */S.pz={r:1,stars:{j:0,s:0,max:10,pj:0,ps:0},jp:0,gm:0,base:180,cb:25,ach:[],achP:20,tot:205,ms:0,coins:10};econSync();ready();ui();runSummary()});await q.waitForTimeout(1200);
  const r={};r.fis=await go('[data-rsgo]');await q.waitForTimeout(500);r.dugum=await go('#ptree [data-tn2="tc2"]');await q.waitForTimeout(200);r.al=await go('#ptree [data-tbuy2]');await q.waitForTimeout(200);
  r.tc2=await q.evaluate(()=>S.tree.tc2|0);r.sek=(await go('#ptree [data-ptab="shop"]'))||!!(await q.$('#ptree .sh76[data-shopopen]'));await q.waitForTimeout(200);r.ac=await go('#ptree [data-shopopen]');await q.waitForTimeout(300);
  r.urun=await go('#ptree [data-cbuy]:not([disabled])');await q.waitForTimeout(300);r.sahip=await q.evaluate(()=>Object.keys(S.cos.own).length);
  add('Gerçek tıklama '+nm+': fiş → ağaç satın al → dükkân aç → ürün al',r.fis&&r.dugum&&r.al&&r.tc2===1&&r.sek&&r.ac&&r.urun&&r.sahip>=1,JSON.stringify(r));
  add('Gerçek tıklama akışında konsol hatası yok '+nm,q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}}
 // 3h) v64 kayıt v52 → v53: ağaç Pati'si eski fiyatlarla bir kez iade, hediye/Tecrübe kalır, dükkân açılır; yenilemede tekrar etmez
 if(SH()){const q=await open(b,{q:'?nomenu'});
  await q.evaluate(()=>{S.v=52;delete S.pmig53;S.pmig52=1;S.pr=2;S.pati=40;S.patiT=300;S.tree={ot1:1,g1:1,tc2:2,ks3:3,tx1:1};S.cos.shop=0;localStorage.setItem('trading-idle-save',JSON.stringify(S,(k,v)=>typeof v==='bigint'?v+'n':v))});
  await q.reload();await q.waitForTimeout(1500);
  const a=await q.evaluate(()=>({v:S.v,pati:S.pati,tree:JSON.stringify(S.tree),shop:S.cos.shop}));
  await q.reload();await q.waitForTimeout(1200);const b2=await q.evaluate(()=>S.pati);
  add('v64 göç v52→v53: ağaç iadesi eski fiyatla (2+3 + 2+3+6 = 16), bir kez',a.v===53&&a.pati===56&&(()=>{const o=JSON.parse(a.tree);return Object.keys(o).sort().join()==='g1,ot1,tx1'})()&&a.shop===1&&b2===56,JSON.stringify(a)+' sonra '+b2);
  add('v64 göç akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3i) v65 el yapımı Prestij Merkezi: yapay kalıplar yok; dükkân aynası gerçek tıklamayla dener, kayıt değişmez
 if(SH()){const q=await open(b,{q:'?nomenu'});
  await q.evaluate(()=>{S.fix=1;S.pr=2;S.pati=300;S.patiT=700;S.cos.shop=1;S.pz={r:2,stars:{j:1,s:0,max:15,pj:6,ps:0},jp:0,gm:0,base:300,cb:45,ach:[],achP:30,tot:351,ms:0,coins:15};econSync();TRSEL2='tc2';openTree(true,'tree')});
  const a=await q.evaluate(()=>({sign:!!document.querySelector('#ptree .sign65'),eyebrow:!!document.querySelector('#ptree .pc-t:not(.w65) small'),nn:!!document.querySelector('#ptree .p2-nn'),jar:!!document.querySelector('#ptree .jar65 img'),slate:!!document.querySelector('#ptree .slate65')}));
  add('v65 Prestij Merkezi: tabela, kavanoz, kara tahta var; üst başlık ve ŞİMDİ/SONRAKİ kutusu yok',a.sign&&a.jar&&a.slate&&!a.eyebrow&&!a.nn,JSON.stringify(a));
  await q.evaluate(()=>{CTAB='cat';openTree(true,'shop')});await q.waitForTimeout(300);
  const eq0=await q.evaluate(()=>JSON.stringify(S.cos.eq));await q.click('#ptree .ps-it .ps-pv');await q.waitForTimeout(300);
  const m=await q.evaluate(()=>({mir:document.querySelectorAll('#ptree .mir65').length,dt:document.querySelectorAll('#ptree [data-try]').length,t:G.try65,eq:JSON.stringify(S.cos.eq)}));
  add('v73 Ayna kalktı: dükkânda "Aynada dene" yok, ürün önizlemesi kaydı değiştirmez',m.mir===0&&m.dt===0&&!m.t&&m.eq===eq0,JSON.stringify(m));
  add('v65 akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3j) sıfırlama ("Yeniden Oyna", ayarlar) çökmez; kozmetik isteğe göre korunur (v65 para/prestij denetiminde bulundu)
 if(SH()){const q=await open(b,{q:'?nomenu'});
  const r=await q.evaluate(()=>{const o={};try{S.cos.own.ktac=1;S.cos.eq.cat='ktac';G.keepCos=1;resetAll();o.keep=S.cos.eq.cat;G.keepCos=0;resetAll();o.clear=S.cos.eq.cat;o.pr=S.pr;o.cash=String(S.cash)}catch(e){o.err=e.message}return o});
  add('Sıfırlama çökmez; Yeniden Oyna kozmetiği korur, tam sıfırlama temizler',!r.err&&r.keep==='ktac'&&r.clear===''&&r.pr===0&&r.cash==='20000',JSON.stringify(r));
  add('Sıfırlama akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3k) v66 açılış: bozuk ekranda tamir düğmesi ($4), ilk mama → katalog kartı → sol katalog, tamir ödenir; para $0 → kedi balonu; volatilite eğitimi; lamba aç/kapa
 if(SH()){const q=await open(b,{q:'?nomenu'});
  await q.evaluate(()=>{localStorage.removeItem('trading-idle-save');G.keepCos=0;resetAll()});await q.waitForTimeout(900);
  const a=await q.evaluate(()=>({fix:S.fix,hidden:document.body.classList.contains('nocat66'),btn:getComputedStyle($('#fix66')).display,dis:$('#fix66 button').disabled}));
  await q.evaluate(()=>{startDrink({pointerType:'mouse'});finishDrink()});await q.waitForTimeout(900);
  const card=await q.evaluate(async()=>{for(let i=0;i<60&&!S.cat66;i++)await new Promise(r=>setTimeout(r,100));return !!S.cat66&&!$('#dw68')});await q.waitForTimeout(300);
  const b2=await q.evaluate(()=>({hidden:document.body.classList.contains('nocat66'),cat66:S.cat66}));await q.click('#fix66 button');await q.waitForTimeout(600);
  const c=await q.evaluate(()=>({fix:S.fix,cash:String(S.cash)}));await q.evaluate(()=>{S.cash=0n;ui()});await q.waitForTimeout(700);
  const z=await q.evaluate(()=>({say:$('#catsay66')&&$('#catsay66').classList.contains('on'),free:$('#foodw').classList.contains('free66')}));
  add('v66 açılış: tamir düğmesi, ilk mamadan sonra katalog kendiliğinden açılır (v108: kâğıt yok), tamir $4 ödenir',a.fix===0&&a.hidden&&a.btn==='flex'&&a.dis&&card&&!b2.hidden&&b2.cat66===1&&c.fix===1&&c.cash==='0',JSON.stringify([a,card,b2,c]));
  add('v66 para $0: kedi "Bu seferlik benden", paket Ücretsiz',z.say&&z.free,JSON.stringify(z));
  {const c0=await q.evaluate(()=>{S.vt68=0;vt68Show();return String(S.cash)});const nb=await q.evaluate(()=>document.querySelectorAll('#vt68 button').length);await q.click('#vt68 .vb68');await q.waitForTimeout(2900);
   const v=await q.evaluate(()=>({open:!!$('#vt68'),done:S.vt68,cash:String(S.cash)}));add('v68 volatilite eğitimi: tek düğme, basınca kendiliğinden kapanır, para değişmez',nb===1&&!v.open&&v.done===1&&v.cash===c0,JSON.stringify([nb,v,c0]))}
  await q.click('.lamp66',{force:true});const l=await q.evaluate(()=>[document.documentElement.classList.contains('lampoff'),S.set.lamp]);add('v66 lamba dokununca kapanır',l[0]&&l[1]===0,JSON.stringify(l));
  {await q.evaluate(()=>{S.fix=0;S.cat66=0;S.mk1=1;cat66Sync();preScreen();v108.open('cat0')});await q.waitForTimeout(1200);
   const v=await q.evaluate(()=>({cat:S.cat66,vis:getComputedStyle($('#list')).visibility}));add('v67/v108 katalog: bilgisayar bozukken de sol katalog görünür',v.cat===1&&v.vis==='visible',JSON.stringify(v))}
  {await q.evaluate(()=>{S.fix=1;S.shopOn=0;S.shopIntro=0;S.shop67=0;S.vt66=1;G.tab68='coins';ui();v108.open('shop')});await q.waitForTimeout(700);const r0=await q.evaluate(()=>({paper:!!$('#dw68'),sh:document.querySelectorAll('.sh108').length}));
   await q.waitForTimeout(1900);const r1=await q.evaluate(()=>({gone:!$('#dw68')&&!$('.sh108'),s67:S.shop67,tab:G.tab68,pz:S.pz,vis:getComputedStyle($('#shop')).visibility,rv:getComputedStyle($('#right')).visibility,tabs:[...document.querySelectorAll('#tabs68 button')].filter(e=>e.offsetParent).length}));
   add('v108 mağaza: kâğıt düşmez, metal parıltıyla sağda açılır, parıltı kendini siler, solda sekme yok',!r0.paper&&r0.sh>=1&&r1.gone&&r1.s67===1&&r1.tab==='coins'&&r1.vis==='visible'&&r1.rv==='visible'&&r1.tabs===0,JSON.stringify([r0,r1]))}
  {const v=await q.evaluate(()=>({sq:[0,5,10,15].map(i=>VSEQ(i).join(',')),mx:[0,5,10,15].map(i=>COINS[i].max),pb:COINS[0].costs.map(cp),q:COINS[5].costs.map(cp),oth:VSEQ(1).join(','),ob:VSEQ(4).join(','),e:COINS[1].costs.map(cp),d:defS().cl[0],inc:COINS.every(c=>c.costs.every((x,i)=>!i||x>c.costs[i-1])&&c.ac.every((x,i)=>!i||x>c.ac[i-1]))}));
   add('v67b/v108 volatilite: 1. coinde 3, 2.–4. coinde 4 yükseltme (64 → 8 dönüm), boss sabit 64; fiyat coin fiyatının 0,5/1,2/2,7(/3,5) katı, artan',v.sq.every(x=>x==='64,32,16,8')&&v.mx.every(m=>m===4)&&v.pb.join('|')==='5|12|27'&&v.q.join('|')==='1.3M|3M|6.8M'&&v.e.join('|')==='50|120|270|350'&&v.inc&&v.oth==='64,32,16,11,8'&&v.ob==='64'&&v.d===1,JSON.stringify(v))}
  {const mg=async(prep)=>{await q.evaluate(prep);await q.reload();await q.waitForTimeout(900);return q.evaluate(()=>({cl:[0,5,10,15].map(i=>S.cl[i]),vm:[S.vm67,S.vm68]}))};
   const m1=await mg(()=>{S.cl[0]=2;S.cl[5]=1;S.cl[10]=2;S.cl[15]=1;delete S.vm67;delete S.vm68;save()});
   const m2=await mg(()=>{S.cl[0]=1;S.cl[5]=2;S.cl[10]=3;S.cl[15]=2;S.vm67=1;delete S.vm68;save()});
   const m3=await mg(()=>{S.cl[0]=3;save()});
   add('v67b göç: v67 öncesi kayıt dört 1. coinde +1, 5cb80f5 kaydı yalnız Pebble +1, ikinci yüklemede değişmez',m1.cl.join()==='3,2,3,2'&&m2.cl.join()==='2,2,3,2'&&m3.cl[0]===3&&m3.vm.join()==='1,1',JSON.stringify([m1,m2,m3]))}
  {const v=await q.evaluate(()=>{const n0=[0,1,2,3].map(i=>genK(i*5,64,1,0).news.length).concat([genK(1,32,1,0).news.length]);
     S.cash=D(1e6);S.an[0]=3;S.cl[0]=2;S.open[0]=1;G.ci=0;G.st='ready';SH='';ui();const b=document.querySelector('#shop [data-a="cup"]');if(b)b.click();const cl0=S.cl[0];
     S.an[0]=4;SH='';ui();document.querySelector('#shop [data-a="cup"]').click();return {n0,lock:!b&&cl0===2,buy:S.cl[0]}});
   add('v79 kötü haber yok (her coinde 0 haber); Volatilite 2 için o coinin Wi-Fi\'si 4 olmalı',v.n0.every(n=>n===0)&&v.lock&&v.buy===3,JSON.stringify(v))}
  {const mg=async(prep)=>{await q.evaluate(prep);await q.reload();await q.waitForTimeout(900);return q.evaluate(()=>({an:S.an.slice(0,6).join(),o:S.open.slice(0,6).join()}))};
   const m1=await mg(()=>{S.open=COINS.map((c,i)=>i<3?1:0);delete S.an;save()});const m2=await mg(()=>{S.an[3]=1;save()});
   add('v68 göç: eski kayıtta açık coinler an=AMAX (v79: 8), ikinci yüklemede değişmez',m1.an==='8,8,8,0,0,0'&&m2.an==='8,8,8,1,0,0',JSON.stringify([m1,m2]));
   const m3=await mg(()=>{S.open=COINS.map((c,i)=>i<5?1:0);S.an=COINS.map((c,i)=>[0,1,2,3,3][i]||0);delete S.wf79;save()});const m4=await mg(()=>{save()});
   add('v79 göç: Analiz 0/1/2/3 → Wi-Fi 0/3/5/8 bir kez (wf79), ikinci yüklemede değişmez',m3.an==='0,3,5,8,8,0'&&m4.an==='0,3,5,8,8,0',JSON.stringify([m3,m4]))}
  {const h77=await q.evaluate(()=>{S.cos.shop=0;icons68();const h=getComputedStyle(document.querySelector('[data-ib68="ach"]')).display==='none';S.cos.shop=1;icons68();return h});add('v77 Başarımlar (kupa) dükkân açılmadan gizli',h77);
   const a0=await q.evaluate(()=>{const A=ac79();ACH79.forEach(x=>{A[x.id]={t:0,c:0}});A.n={};S.bp=7;save();openApp79('ach');return {cards:document.querySelectorAll('#app79 .ac79').length,n:ACH79.length,tot:ACH79.reduce((s,x)=>s+x.p.reduce((a,b)=>a+b,0),0),shop:COS.filter(x=>!x.gold).reduce((s,x)=>s+(x.p|0),0),bp:S.bp|0,btn:document.querySelectorAll('#app79 [data-cl]').length}});
   await q.evaluate(()=>{ac79().n.trd=25;achScan79()});await q.waitForTimeout(500);
   const a1=await q.evaluate(()=>({t:ac79().trd.t,c:ac79().trd.c,bp:S.bp|0,btn:!!document.querySelector('#app79 [data-cl="trd"]')}));
   if(a1.btn)await q.click('#app79 [data-cl="trd"]');await q.waitForTimeout(900);
   const a1b=await q.evaluate(()=>{const r={c:ac79().trd.c,bp:S.bp|0,shown:+(document.querySelector('#app79 .bp79')||{}).textContent,btn:!!document.querySelector('#app79 [data-cl="trd"]')};try{closeApp79()}catch(e){}return r});
   const a2=await q.evaluate(()=>{S.cos.shop=1;S.bp=100;const p0=S.pati|0;PTAB='shop';openTree(true);const it=COS.find(x=>!S.cos.own[x.id]&&!x.gold&&x.c!=='kit'&&x.c!=='stk');const b=document.querySelector(`#ptree [data-cbuy="${it.id}"]`);const txt=b?b.textContent:'';if(b)b.click();const r={id:it.id,p:it.p,txt,bp:S.bp,own:!!S.cos.own[it.id],pati:(S.pati|0)===p0};closeTree&&closeTree();return r});
   add('v79 başarım: 16 tane, ödül elle alınır (Al), puan sayarak artar; toplam ≈ 1,2 × dükkân; dükkânda puanla alınır, Pati değişmez',a0.n===16&&a0.cards===16&&a0.btn===0&&a0.tot/a0.shop>1.1&&a0.tot/a0.shop<1.3&&a1.t===1&&a1.c===0&&a1.bp===7&&a1.btn&&a1b.c===1&&a1b.bp===10&&a1b.shown===10&&!a1b.btn&&a2.own&&a2.bp===100-a2.p&&a2.pati&&/puan|points/.test(a2.txt),JSON.stringify([a0,a1,a1b,a2]))}
  {await q.evaluate(()=>{G.mod='s';renderMod()});const v=await q.evaluate(()=>({h:!!$('#mb .dev67'),tm:!!$('#mb [data-tm]'),t:!!$('#mb [data-set="test"]')}));add('v67 ayarlarda geliştirici hile düğmeleri var',v.h&&v.tm&&v.t,JSON.stringify(v));await q.evaluate(()=>{G.mod='';renderMod()})}
  {const p0=await q.evaluate(()=>{G.mod='';renderMod();S.cash=D(1e6);ui();const p=S.pati|0;dev67('item');dev67('finish');return p});await q.waitForTimeout(1500);
   const v=await q.evaluate(p0=>{const pz=S.pz;if(!pz)return {err:'pz yok'};const rows=pzRows67(pz),rt=rows.reduce((x,y)=>x+y[2],0),ch=sumChips(pz),m=ch.match(/tot67[^>]*>[^<]*<b>\+(\d+)/);return {rt,chip:m?+m[1]:-1,tot:pz.tot,add:(S.pati|0)-p0}},p0);
   add('v67 §4.5: alt çubuk toplamı = fiş TOPLAM = eklenen Pati (geliştirici: ikramı al + koşuyu bitir)',v.rt===v.tot&&v.chip===v.tot&&v.add===v.tot,JSON.stringify(v))}
  {await q.evaluate(()=>{layersOff&&layersOff();dev67('run',4);dev67('item');dev67('finish')});await q.waitForTimeout(13000);
   const v=await q.evaluate(()=>({over:S.over,r4:(S.runs||[]).some(x=>x&&x.r===3),again:(()=>{const a=$('#again').getBoundingClientRect();return a.bottom<=innerHeight&&a.top>=0&&a.height>=40})()}));
   add('v67 §4.6: final — 4. koşu fişte, Yeniden oyna ekranda',v.over===1&&v.r4&&v.again,JSON.stringify(v))}
  add('v66 açılış akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3m) v68 ferah düzen (1920×1080): sahne dolu, monitör aynı boy, az metin, masa çakışmaz, sağda 3 kart, solda 2 sekme, Otomasyon oku, katalog düşüşü, çanta deseni
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1920,height:1080}}});
  const v=await w.evaluate(()=>{const R=e=>e.getBoundingClientRect(),vis=e=>{const s=getComputedStyle(e),x=R(e);return s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>0&&x.width>0&&x.height>0};
   const st=R($('#stage')),fill=Math.max(Math.abs(st.left),Math.abs(st.top),Math.abs(st.right-innerWidth),Math.abs(st.bottom-innerHeight)),m=$('#mon');
   const tx=[...m.querySelectorAll('*')].filter(e=>vis(e)&&!e.closest('#png79')&&!(e.classList.contains('n')&&e.closest('#note'))&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).length;
   const ob=['.lamp66','#foodw','#catw'].map(s=>$(s)).filter(e=>e&&vis(e)).map(R),scr=R($('#screen')),hit=(a,c)=>a.left<c.right-2&&c.left<a.right-2&&a.top<c.bottom-2&&c.top<a.bottom-2;let ov=0;
   ob.forEach((a,i)=>{ob.forEach((c,j)=>{if(j>i&&hit(a,c))ov++});if(hit(a,scr))ov++});
   return {fill:+fill.toFixed(1),mw:+(m.offsetWidth/1048).toFixed(3),mh:+(m.offsetHeight/778).toFixed(3),tx,ob:ob.length,ov,up:document.querySelectorAll('#up68 .uc68').length,tabs:document.querySelectorAll('#tabs68 button').length,
    kh:$('#list .th72').getBoundingClientRect().top>=$('#list').getBoundingClientRect().top-1}});
  add('v68 ferah: 1920×1080 sahne dolu (≤2 px), monitör 1048×778 (±%2), monitörde ≤ 8 metin, masa nesneleri çakışmaz, sağda 3 kart, solda 2 sekme, Katalog 1 başlığı görünür',v.fill<=2&&Math.abs(v.mw-1)<=.02&&Math.abs(v.mh-1)<=.02&&v.tx<=8&&v.ob>=3&&v.ov===0&&v.up===3&&v.tabs===2&&v.kh,JSON.stringify(v));
  await w.evaluate(()=>{S.fix=1;S.cat66=1;S.shop67=1;S.shopOn=1;S.auto68=1;S.rev=S.rev||{};S.rev.au=1;S.cash=D(1e9);G.tab68='shop';G.pg68=0;ui()});await w.waitForTimeout(400);
  const p1=await w.evaluate(()=>{const vis=e=>getComputedStyle(e).display!=='none'&&e.offsetHeight>0;return {up:$('#up68').parentElement.id,arr:[...document.querySelectorAll('#pgh68 .pa68')].filter(vis).length,n0:[...document.querySelectorAll('#sh104 [data-k="rb"],#sh104 [data-k="rlup"],#sh104 [data-k="tc"],#sh104 .lk104')].filter(vis).length,n1:[...document.querySelectorAll('#sh104 [data-k="au"],#sh104 [data-k="spc"],#sh104 .lk104')].filter(vis).length,h:($('#pgh68')||{}).textContent||''}});
  add('v75 tek sağ panel: Yükseltmeler mağazayla aynı panelde (#right), ok yok, Bobby/Özel ve Otomasyon bölümleri aynı listede',p1.up==='right'&&p1.arr===0&&p1.n0>0&&p1.n1>0&&/Mağaza|Shop/.test(p1.h),JSON.stringify(p1));
  await w.evaluate(()=>{G.tab68='coins';S.pr=1;econSync();S.kat68=[1,0,0,0];S.co[1]=1;ui();v108.open('cat1')});await w.waitForTimeout(700);const k0=await w.evaluate(()=>{const e=$('.sh108'),t=$('#list .tr72[data-k="1"]');if(!e||!t)return null;const a=e.getBoundingClientRect(),b=t.getBoundingClientRect();return {in:Math.abs(a.left-b.left)<4&&Math.abs(a.width-b.width)<6,paper:!!$('#dw68')}});await w.waitForTimeout(1500);
  const k=await w.evaluate(()=>({k:S.kat68[1],gone:!$('#dw68'),h:!!$('#list .th72[data-kh="1"]'),c:getComputedStyle($('#list [data-kh="1"]')).getPropertyValue('--kc').trim()}));
  add('v108 Katalog 2: kâğıt düşmez, tepsisi parıltıyla kendi renginde açılır',!!k0&&k0.in&&!k0.paper&&k.k===1&&k.gone&&k.h&&k.c==='#FF9E6E',JSON.stringify([k0,k]));
  const g=await w.evaluate(()=>{const a=bagGrid64().a,lab=new Set(),pal=new Set();let paw=0;a.forEach((r,y)=>r.forEach((c,x)=>{if(!c)return;pal.add(c.toUpperCase());if(x>=4&&x<18&&y>=11&&y<19){lab.add(c.toUpperCase());if(c.toUpperCase()==='#F3E6C8')paw++}}));
   return {paw,lab:[...lab].join(),blue:[...pal].some(c=>{const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);return b>r+40&&g>r+20&&b>120})}});
  add('v68 çanta: etikette krem pati izi (24 piksel), balık/mavi yok',g.paw===24&&!g.blue,JSON.stringify(g));
  add('v68 ferah düzen sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3n) v69 masa fiziği (1920×1080): paket düşer ve uyur, kaba bırakınca dökme, kediye çarpma, lamba, askı, katalog süzülmesi, Bornoz yalanması, Koşu Yeleği getirme, RM ve fizik kapalı
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1920,height:1080}}});
  const raf=(fn,ms)=>w.evaluate(([f,ms])=>new Promise(res=>{const t0=performance.now(),g=new Function('t0','return ('+f+')(t0)');const s=()=>{let v;try{v=g(t0)}catch(e){v={err:e.message}}if(v||performance.now()-t0>ms){res(v||{t:-1});return}requestAnimationFrame(s)};s()}),[fn.toString(),ms]);
  /* v98: süreler fizik saatinde (step69 adımları) ölçülür; 20 fps altındaki test makinesinde oyun fiziği bilerek ağır çekim olur. Eşikler aynı. */
  await w.evaluate(()=>{const s0=step69;window.__ps=0;step69=function(h){window.__ps+=h*1000;return s0.apply(this,arguments)}});
  await w.evaluate(()=>{S.fix=1;S.bottles=1;ph69.seed(7);window.__p0=window.__ps;ph69.bag(800,340,0,0)});
  const a=await raf(()=>{const b=ph69.BAG69.b;return b&&b.zz?{t:Math.round(window.__ps-window.__p0)}:null},12000);await w.waitForTimeout(450);
  Object.assign(a,await w.evaluate(()=>{const b=ph69.BAG69.b,m=sm69(),r=b.el.getBoundingClientRect(),d=((b.a*180/Math.PI)%90+90)%90;return {bot:+((r.bottom-m.r.top)/m.k-ph69.PH69.g.F).toFixed(1),deg:+Math.min(d,90-d).toFixed(1)}}));
  add('v69 paket: ortada doğar, 2,5 sn içinde masada uyur, alt kenar masada ±2 px, açı 0°/90° ±3°',a.t>0&&a.t<=2500&&Math.abs(a.bot)<=2&&a.deg<=3,JSON.stringify(a));
  {const bx=await w.evaluate(()=>{const r=ph69.BAG69.b.el.getBoundingClientRect(),o=$('#bowl').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,o.left+o.width/2,o.top+o.height/2]});
   await w.mouse.move(bx[0],bx[1]);await w.mouse.down();for(let i=1;i<=10;i++){await w.mouse.move(bx[0]+(bx[2]-bx[0])*i/10,bx[1]+(bx[3]-bx[1])*i/10);await w.waitForTimeout(16)}await w.mouse.up();await w.waitForTimeout(200);
   const d=await w.evaluate(()=>({drink:!!G.drink,body:!!ph69.BAG69.b,bot:S.bottles}));await w.waitForTimeout(4400);const d2=await w.evaluate(()=>({drink:!!G.drink,bowl:+BOWL.fill.toFixed(2)}));
   add('v69 paket kabın üstüne bırakılınca dökme başlar, cisim kalkar',d.drink&&!d.body&&d.bot===0&&!d2.drink&&d2.bowl>.5,JSON.stringify([d,d2]))}
  {await w.evaluate(()=>{CAT.eatUntil=0;BOWL.fill=0;ph69.CA69.cd=0;ph69.CA69.ad='';S.bottles=1;const g=ph69.geo();ph69.bag(g.cat.l-220,g.cat.t+20,1900,-150)});
   const c=await raf(()=>ph69.anim69.cat.ad?{ad:ph69.anim69.cat.ad,lvl:ph69.CA69.lvl,cd:Math.round(ph69.CA69.cd-performance.now())}:null,2500);
   add('v69 paket kediye çarpınca kedi tepki verir (carp), 1,5 sn bekleme',c.ad==='carp'&&c.lvl>=1&&c.cd>1300&&c.cd<=1500,JSON.stringify(c));await w.waitForTimeout(2200)}
  {await w.evaluate(()=>{S.bottles=1;ph69.PH69.lamp.a=0;ph69.PH69.lamp.w=0;window.__p0=window.__ps;ph69.bag(620,800,-1700,-150)});
   const l=await raf(()=>{const L=ph69.PH69.lamp;window.__lm=Math.max(window.__lm||0,Math.abs(L.a));if(window.__lm>0&&L.a===0&&L.w===0)return {mx:+(window.__lm*180/Math.PI).toFixed(2),t:Math.round(window.__ps-window.__p0)};return null},15000);
   add('v69 lamba: çarpmada en çok 7°, 3 sn içinde durur',l.mx>.3&&l.mx<=7&&l.t>0&&l.t<=3000,JSON.stringify(l))}
  {const paths=[],sl=[];for(let k=0;k<2;k++){await w.evaluate(k=>{ph69.seed(1000+k*777);window.__p0=window.__ps},k);const hb=await w.evaluate(()=>{const r=$('#rh69').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.6]});
    await w.mouse.click(hb[0],hb[1]);const pa=[];for(let i=0;i<10;i++){await w.waitForTimeout(100);pa.push(await w.evaluate(()=>{const r=ph69.PH69.rope,q=r.p[r.n-1];return [q[0],q[1]]}))}paths.push(pa);
    sl.push((await raf(()=>ph69.PH69.rope.zz?{t:Math.round(window.__ps-window.__p0)}:null,20000)).t)}
   let d=0;for(let i=0;i<10;i++)d+=Math.hypot(paths[0][i][0]-paths[1][i][0],paths[0][i][1]-paths[1][i][1]);d/=10;
   const l0=await w.evaluate(()=>S.set.lamp===0?0:1),bd=await w.evaluate(()=>{const r=ph69.PH69.rope,q=r.p[r.n-1],m=sm69();return [m.r.left+q[0]*m.k,m.r.top+q[1]*m.k]});
   await w.mouse.move(bd[0],bd[1]);await w.mouse.down();for(let i=1;i<=8;i++){await w.mouse.move(bd[0],bd[1]+i*5);await w.waitForTimeout(16)}await w.mouse.up();await w.waitForTimeout(300);
   const l1=await w.evaluate(()=>({lamp:S.set.lamp===0?0:1,off:document.documentElement.classList.contains('lampoff')}));
   add('v69 askı: iki tıklama farklı yol (>12 px), 6 sn içinde uyur, 18 px+ çekince lamba aç/kapa',d>12&&sl.every(t=>t>0&&t<=6000)&&l1.lamp!==l0&&l1.off===(l1.lamp===0),JSON.stringify({d:+d.toFixed(1),sl,l0,l1}));
   await w.evaluate(()=>{S.set.lamp=1;applyRm&&applyRm();document.documentElement.classList.remove('lampoff')})}
  {await w.evaluate(()=>{S.fix=0;S.cat66=0;S.mk1=1;cat66Sync();preScreen();v108.open('cat0')});
   const c=await raf(()=>$('.sh108')?{ok:1}:null,3000);const s=await w.evaluate(()=>({paper:!!$('#dw68'),bodies:ph69.PH69.b.filter(b=>b.kind==='cat').length}));
   await w.waitForTimeout(1900);const o=await w.evaluate(()=>({gone:!$('.sh108'),h:!!$('#list .th72[data-kh="0"]'),cat66:S.cat66}));
   add('v108 katalog 1: masaya kâğıt düşmez, tepsi parıltıyla açılır ve başlık görünür',c.ok&&!s.paper&&s.bodies===0&&o.gone&&o.h&&o.cat66===1,JSON.stringify([s,o]))}
  {await w.evaluate(()=>{S.cos.own.kbornoz=1;S.cos.eq.cat='kbornoz';applyCos();CAT.eatUntil=0;BOWL.fill=0;ph69.CA69.ad='';ph69.CA69.gcd=0});await w.waitForTimeout(300);
   const c0=await w.evaluate(()=>String(S.cash)),n0=await w.evaluate(()=>ac68().c.groom69|0),cr=await w.evaluate(()=>{const r=$('#catc').getBoundingClientRect();return [r.left+r.width*.5,r.top+r.height*.6]});
   await w.mouse.click(cr[0],cr[1]);
   const g=await raf(()=>{const C=ph69.CA69;if(C.ad==='groom'){window.__gt=C.t0;return null}return window.__gt?{ms:Math.round(performance.now()-window.__gt)}:null},4000);
   Object.assign(g,await w.evaluate(([c0,n0])=>({same:String(S.cash)===c0,cnt:(ac68().c.groom69|0)-n0}),[c0,n0]));
   add('v69 Bornoz: kediye tıklama → yalanma 2,4 sn ±0,1, para değişmez, sayaç artar',g.ms>=2300&&g.ms<=2500&&g.same&&g.cnt===1,JSON.stringify(g))}
  {await w.evaluate(()=>{S.rob=1;S.robOn=1;S.en=CB[S.bc-1];S.cos.own.dyelek=1;S.cos.eq.dog='dyelek';applyCos();ui()});
   const m=await raf(()=>{const b=ph69.FE69.bone;return b&&!ph69.FE69.merging?{one:document.querySelectorAll('#ph69 .bone69').length,parts:document.querySelectorAll('#ph69 .bp69').length,bowl:!!G.bone69}:null},5000);
   await w.evaluate(()=>{ph69.FE69.log.length=0;const b=ph69.FE69.bone;b.zz=0;b.x=520;b.y=640;b.vx=900;b.vy=-500;b.w=8;ph69.thrown(b)});
   const f=await raf(t0=>{const F=ph69.FE69;return F.st==='bekle'&&F.log.includes('dön')&&performance.now()-t0>1500?{t:Math.round(performance.now()-t0)}:null},12000);
   Object.assign(f,await w.evaluate(()=>{const F=ph69.FE69,b=F.bone,g=ph69.PH69.g;return {log:F.log.join('>'),dx:Math.round(b.x-g.mc),zz:b.zz,back:!$('#dogc').classList.contains('away69')}}));
   const seq=['koş','al','getir','bırak','dön'];let ix=-1;const inOrder=seq.every(s=>{const j=f.log.split('>').indexOf(s,ix+1);if(j<0)return false;ix=j;return true});
   add('v69 Koşu Yeleği: 9 parça → tek kemik; fırlatınca koş → al → getir → bırak → dön, kemik ortada ±40 px, Bobby yerine döner',m.one===1&&m.parts===0&&inOrder&&Math.abs(f.dx)<=40&&f.back,JSON.stringify([m,f]))}
  {await w.evaluate(()=>{S.set.rm=1;applyRm();S.fix=0;S.cat66=0;S.mk1=1;cat66Sync();preScreen();v108.open('cat0')});
   const r=Object.assign({},await raf(()=>{const e=$('.sh108');return e?{rmc:e.classList.contains('rm'),an:getComputedStyle(e.querySelector('i')).animationName}:null},3000));await w.waitForTimeout(700);r.cat=await w.evaluate(()=>S.cat66===1&&!$('#dw68'));
   await w.evaluate(()=>{const g=ph69.geo();ph69.CA69.cd=0;ph69.CA69.ad='';hit69('cat',1600,0,-1,{x:g.cat.l})});r.ad=await w.evaluate(()=>ph69.CA69.ad);
   await w.evaluate(()=>{S.set.rm=0;S.set.phys=0;applyRm();S.bottles=1;sync69()});await w.waitForTimeout(800);
   Object.assign(r,await w.evaluate(()=>({off:!phOn69(),bag:!!ph69.BAG69.b})));
   await w.evaluate(()=>{S.fix=0;S.cat66=0;S.mk1=1;cat66Sync();preScreen();v108.open('cat0')});await w.waitForTimeout(1500);r.cat2=await w.evaluate(()=>S.cat66===1&&!$('#dw68'));
   add('v69/v108 RM ve "Masa fiziği" kapalı: katalog hareketsiz parıltıyla açılır, kedi tek kare, paket cismi yok',r.rmc&&r.an==='none'&&r.cat&&r.ad==='rm'&&r.off&&!r.bag&&r.cat2,JSON.stringify(r))}
  add('v69 masa fiziği sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3o) v69 telefon yatay: askı var, katalog dokunma alanı ≥ 44 ekran px, paket masada uyur, v68 ölçüleri (monitör aynı) korunur
 if(SH()){const {devices}=require('playwright');const w=await open(b,{q:'?nomenu',ctx:{...devices['iPhone 13 landscape']}});
  await w.evaluate(()=>{S.fix=0;S.cat66=0;S.mk1=1;cat66Sync();preScreen();v108.open('cat0')});await w.waitForTimeout(2600);
  const v=await w.evaluate(()=>({tel:$('#stage').classList.contains('tel'),rope:!!ph69.PH69.rope,cat:S.cat66===1&&!!$('#list .th72[data-kh="0"]'),paper:!!$('#dw68')}));
  await w.evaluate(()=>{S.bottles=1;ph69.seed(7);ph69.bag(800,340,0,0)});v.bag=(await w.evaluate(()=>new Promise(res=>{const t0=performance.now(),f=()=>{const b=ph69.BAG69.b;if(b&&b.zz)return res(Math.round(performance.now()-t0));if(performance.now()-t0>4000)return res(-1);requestAnimationFrame(f)};f()})));
  add('v69/v108 telefon yatay: askı var, katalog kâğıtsız açılır; paket 2,5 sn içinde uyur',v.tel&&v.rope&&v.cat&&!v.paper&&v.bag>0&&v.bag<=2500,JSON.stringify(v));
  add('v69 telefon sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3p) v70 olgun görünüm + siren + piksel kedi (+ müzik ayrı süreçte, QUICK'te atlanır)
 if(SH()){const w=await open(b,{q:'?nomenu'});
  await w.evaluate(()=>{S.fix=1;S.cash=D(5000);for(let i=0;i<10;i++)S.open[i]=1;S.cat66=1;S.shop67=1;G.ci=0;ui()});await w.waitForTimeout(900);
  const v=await w.evaluate(()=>{const vis=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>0&&r.width>0&&r.height>0};
   const fw=[...document.querySelectorAll('body *')].filter(e=>vis(e)&&!e.closest('#mon')&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&+getComputedStyle(e).fontWeight>=800).map(e=>(e.id||e.className)+':'+e.textContent.trim().slice(0,12));
   const br=[...document.querySelectorAll('button')].filter(e=>vis(e)&&!e.closest('#mon')).map(e=>[(e.id||e.className),parseFloat(getComputedStyle(e).borderRadius)||0]).filter(x=>x[1]>12&&x[1]<99);
   const pri=document.querySelectorAll('.pri70').length;
   const rgb=c=>{const m=c.match(/[\d.]+/g).map(Number);return m};const lum=c=>{const [r,g,b]=rgb(c).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
   const bg=e=>{for(;e;e=e.parentElement){const st=getComputedStyle(e),c=st.backgroundColor;if(c&&!/rgba\(.*, 0\)$/.test(c)&&c!=='transparent')return c;if(/gradient/.test(st.backgroundImage)){const o=(st.backgroundImage.match(/rgba?\([^)]*\)/g)||[]).find(x=>/^rgb\(/.test(x));if(o)return o}}return 'rgb(15,23,69)'};   /* v74: düz renk yoksa degradenin ilk opak durağı */
   const cr=e=>{if(!e)return 0;const a=lum(getComputedStyle(e).color),b2=lum(bg(e));return +((Math.max(a,b2)+.05)/(Math.min(a,b2)+.05)).toFixed(2)};
   const pairs=['.th72 .tt72 b','.th72 .tt72 small','.um68 b','.lv68 small','#tabs68 button.on','#tabs68 button:not(.on)'].map(q=>[q,cr(document.querySelector(q))]);
   return {fw,br,pri,pairs}});
  add('v70 monitör dışında 800+ ağırlıklı görünür metin yok',v.fw.length===0,v.fw.slice(0,6).join(' ; '));
  add('v70 görünür düğmelerde köşe yarıçapı ≤ 12 px (hap hariç)',v.br.length===0,JSON.stringify(v.br.slice(0,6)));
  add('v70 aynı anda en çok 1 dolu birincil düğme (.pri70)',v.pri<=1,'pri70='+v.pri);
  for(const x of v.pairs)if(/^\.th72/.test(x[0]))x[1]=await pxCr(w,x[0]);
  add('v70 6 metin/zemin çiftinde kontrast ≥ 4,5',v.pairs.every(x=>x[1]>=4.5),JSON.stringify(v.pairs));
  /* siren: boss dışında gizli; boss'ta görünür, ekranın orta üstüne yapışık, ~8+ kare/sn; RM'de tek kare */
  const off=await w.evaluate(()=>getComputedStyle($('#siren')).display);
  await w.evaluate(()=>{G.ci=4;ui()});await w.waitForTimeout(600);
  const s1=await w.evaluate(()=>new Promise(res=>{const c=$('#siren'),r=c.getBoundingClientRect(),q=$('#siren').parentElement.getBoundingClientRect();let n=0,last=SIREN.fr;const t0=performance.now();
   const f=()=>{if(SIREN.fr!==last){n++;last=SIREN.fr}if(performance.now()-t0<1000)return requestAnimationFrame(f);res({disp:getComputedStyle(c).display,top:Math.round(r.top-q.top),cx:Math.round(r.left+r.width/2-(q.left+q.width/2)),w:Math.round(r.width),n})};f()}));
  await w.evaluate(()=>{S.set.rm=1;applyRm()});await w.waitForTimeout(100);
  const s2=await w.evaluate(()=>new Promise(res=>{const a=SIREN.fr;setTimeout(()=>res({same:SIREN.fr===a}),600)}));
  await w.evaluate(()=>{S.set.rm=0;applyRm();G.ci=0;ui()});await w.waitForTimeout(400);const off2=await w.evaluate(()=>getComputedStyle($('#siren')).display);
  add('v70 siren: boss dışında gizli, boss\'ta orta üstte yapışık, 1 sn\'de ≥ 8 kare, RM\'de sabit',off==='none'&&s1.disp==='block'&&Math.abs(s1.top)<=2&&Math.abs(s1.cx)<=2&&s1.n>=8&&s2.same&&off2==='none',JSON.stringify({off,s1,s2,off2}));
  /* kedi: kullanıcı isteğiyle eski 64'lük çizim (v70 48'lik ızgara kapalı) */
  const k=await w.evaluate(()=>({def:!window.__cat48,same:catCanvas3({},3).toDataURL()===window.m70cc3({},3).toDataURL(),w:catCanvas3({},3).width}));
  add('v70 kedi eski 64\'lük çizimde (kullanıcı 12-06)',k.def&&k.same&&k.w===192,JSON.stringify(k));
  await w.evaluate(()=>{G.mod='s';renderMod()});await w.waitForTimeout(300);
  const st=await w.evaluate(()=>{const b=$('#mb [data-set="mvol"]');const a=b&&b.textContent;b&&b.click();return {a,b:b&&$('#mb [data-set="mvol"]').textContent,mgap:!!$('#mb [data-set="mgap"]'),v:S.set.mvol}});
  add('v70 ayarlar: Müzik sesi kademesi döner, Müzik araları satırı var',/^(%50|50%)$/.test(st.a)&&/^(%75|75%)$/.test(st.b)&&st.mgap&&st.v===2,JSON.stringify(st));
  add('v70 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3q) v71 işlenmiş metal: ölçüler aynı, vidalar, kontrast, lamba, onarım yansıması, sade plaka metni
 if(SH()){const w=await open(b,{q:'?nomenu'});
  await w.evaluate(()=>{S.fix=1;S.cash=D(5000);for(let i=0;i<5;i++)S.open[i]=1;S.cat66=1;S.shop67=1;G.ci=0;G.tab68='coins';ui()});await w.waitForTimeout(900);
  const v=await w.evaluate(()=>{const m=$('#mon'),sw=$('.swrap');
   const rgb=c=>{const m=(c.match(/[\d.]+/g)||[0,0,0]).map(Number);return /^color\(srgb/.test(c)?m.map(x=>x*255):m};const lum=c=>{const [r,g,b]=rgb(c).slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
   const bg=e=>{for(;e;e=e.parentElement){const st=getComputedStyle(e),c=st.backgroundColor;if(c&&!/rgba\(.*, 0\)$/.test(c)&&c!=='transparent')return c;if(/gradient/.test(st.backgroundImage)){const o=(st.backgroundImage.match(/(rgba?|color)\([^)]*\)/g)||[]).find(x=>/^(rgb\(|color\(srgb [\d.]+ [\d.]+ [\d.]+\))/.test(x));if(o)return o}}return 'rgb(15,23,69)'};   /* v78: color(srgb …) da okunur */   /* v74: düz renk yoksa degradenin ilk opak durağı */
   const crc=(a,b2)=>+((Math.max(lum(a),lum(b2))+.05)/(Math.min(lum(a),lum(b2))+.05)).toFixed(2);const cr=e=>e?crc(getComputedStyle(e).color,bg(e)):0;
   const kh=[...document.querySelectorAll('.tr72')];const khImg=kh.map(e=>(getComputedStyle(e).backgroundImage.match(/data:image\/png/g)||[]).length);
   const ks=new Set([...document.querySelectorAll('#mon .sw71,#left .sw71')].map(e=>e.dataset.k));
   const txt=[...document.querySelectorAll('.th72')].map(e=>e.textContent);
   const tk=document.querySelector('#list .cc72');
   const pairs=[['.th72 .tt72 b',cr(document.querySelector('.th72 .tt72 b'))],['.cc72 .t78 b',cr(document.querySelector('.cc72 .t78 b'))],['.cc72 .pr72',cr(document.querySelector('.cc72 .pr72'))]];
   const room='rgb(15, 23, 69)',th={};for(const t of ['','tnane','tmercan','tlavanta','tbuz','tgul']){t?document.documentElement.dataset.th=t:delete document.documentElement.dataset.th;const c=getComputedStyle(document.documentElement).getPropertyValue('--mon-face-1').trim();const d=document.createElement('i');d.style.color=c;document.body.appendChild(d);th[t||'vars']=crc(getComputedStyle(d).color,room);d.remove()}delete document.documentElement.dataset.th;
   return {mw:m.offsetWidth,mh:m.offsetHeight,sw:sw.offsetWidth+'x'+sw.offsetHeight,tkh:tk&&tk.offsetHeight,mon:m.querySelectorAll('.sw71').length,rack:$('#left').querySelectorAll('.sw71').length,khImg,ks:ks.size,
    kat:txt.some(t=>/^\s*(\d\. Katalog|Catalog \d)/.test(t)),dot:txt.some(t=>t.includes(' · ')),bef:getComputedStyle(document.querySelector('#list .cc72.on')||tk,'::before').content,pairs,th,
    plate:$('#mon .mp71').textContent,stk:typeof stkZones==='function'?stkZones().length:-1}});
  add('v71/v72 monitör 1048×778 ve ekran çerçevesi aynı, coin kartı 66 birim (ikramla 51)',v.mw===1048&&v.mh===778&&[51,66].includes(v.tkh),JSON.stringify({mw:v.mw,mh:v.mh,sw:v.sw,tkh:v.tkh}));
  add('v71/v73 vidalar: monitör 4, raf 4 (tek parça levha, tepsilerde ayrı levha yok); en az 3 oluk açısı',v.mon===4&&v.rack===4&&v.khImg.length>0&&v.khImg.every(n=>n===0)&&v.ks>=3,JSON.stringify({mon:v.mon,rack:v.rack,kh:v.khImg,ks:v.ks}));
  v.pairs[0][1]=await pxCr(w,'.th72 .tt72 b');
  add('v72/v73 tepsi başlığı ≥ 4,5; coin adı ve fiyat (kalın, kullanıcı paleti #FFE1AD/#57636D) ≥ 3',v.pairs[0][1]>=4.5&&v.pairs.every(x=>x[1]>=3),JSON.stringify(v.pairs));
  add('v71 her temada kasa/oda kontrastı ≥ 2:1',Object.values(v.th).every(x=>x>=2),JSON.stringify(v.th));
  add('v106 plakada "1. Katalog" yazar, " · " yok; seçili cepte ::before şeridi yok, model plakası ilk koşuda boş',v.kat&&!v.dot&&(v.bef==='none'||v.bef==='normal')&&v.plate==='',JSON.stringify({kat:v.kat,dot:v.dot,bef:v.bef,plate:v.plate}));
  const lp=await w.evaluate(async()=>{const a=+getComputedStyle($('#mon'),'::before').opacity;document.documentElement.classList.add('lampoff');await new Promise(r=>setTimeout(r,700));const o=+getComputedStyle($('#mon'),'::before').opacity;document.documentElement.classList.remove('lampoff');return {a,o}});
  add('v71 lamba kapalıyken masa yansıması söner',lp.a>0&&lp.o===0,JSON.stringify(lp));
  const sp=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const sp=$('#mon .sp71');sp.classList.remove('go');S.fix=0;await W(400);S.fix=1;await W(400);const a=sp.classList.contains('go');sp.classList.remove('go');S.set.rm=1;applyRm();S.fix=0;await W(400);S.fix=1;await W(400);const b2=sp.classList.contains('go');S.set.rm=0;applyRm();return {a,rm:b2}});
  add('v71 onarımda kasadan tek yansıma geçer, RM\'de geçmez',sp.a&&!sp.rm,JSON.stringify(sp));
  await w.evaluate(()=>{S.pr=1;hw71()});const pl=await w.evaluate(()=>$('#mon .mp71').textContent);await w.evaluate(()=>{S.pr=0;hw71()});
  add('v71 ilk prestijden sonra model plakası "TI-70 s/n 02"',/TI-70/.test(pl)&&/02/.test(pl),pl);
  const pm=await w.evaluate(async()=>{const bg=q=>getComputedStyle(document.querySelector(q)).backgroundImage;const up=bg('#up68');const n=(up.match(/data:image\/png/g)||[]).length;
   const sn=()=>[getComputedStyle($('#left'),'::before').backgroundImage,bg('#cashp'),bg('#up68')].map(x=>x.replace(/url\([^)]*\)/g,''));const a=sn();document.documentElement.dataset.th='tnane';await new Promise(r=>setTimeout(r,100));const b2=sn();delete document.documentElement.dataset.th;
   const uc=document.querySelector('#up68 .uc68 .um68 b');const t=uc?{w:uc.scrollWidth,c:uc.clientWidth}:{w:0,c:0};const rgb=c=>{const m=(c.match(/[\d.]+/g)||[0,0,0]).map(Number);return /^color\(srgb/.test(c)?m.map(x=>x*255):m},lum=c=>{const [r,g,b]=rgb(c).slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b},cr=(a,b)=>+((Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05)).toFixed(2);
   const hc={};for(const th of ['','tnane','tmercan','tlavanta','tbuz','tgul']){th?document.documentElement.dataset.th=th:delete document.documentElement.dataset.th;hc[th||'vars']=cr(getComputedStyle($('.uh68')).color,'rgb(216, 220, 225)')}delete document.documentElement.dataset.th;
   const bk=cr(getComputedStyle($('#v62c .nx')||$('#v62c')).color,getComputedStyle($('#v62c')).backgroundColor);
   return {n,ch:a.map((x,i)=>x!==b2[i]),t,hc,bk}});
  add('v71b/v75 sağ panel: vida yok (pürüzsüz); raf, bakiye ve sağ panel sabit gümüş (temayla değişmez); kart adı kesilmez; kazınmış başlık ve gömme bakiye ekranı kontrastı ≥ 4,5',pm.n===0&&pm.ch.every(x=>!x)&&pm.t.w<=pm.t.c+1&&Object.values(pm.hc).every(x=>x>=4.5)&&pm.bk>=4.5,JSON.stringify(pm));
  add('v71 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
// 3r) v72 coin kataloğu: renkli tepsiler, tıklanmaz başlık, açılmamış katalog yok, pencere kısa
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1920,height:1080}}});
  const sz0=await w.evaluate(()=>['#left','#right','#mon','#list'].map(q=>{const e=$(q);return e.offsetWidth+'x'+(q==='#right'&&!S.shop67?'k':e.offsetHeight)}));
  await w.evaluate(()=>{S.fix=1;S.cash=D(5000);for(let i=0;i<4;i++)S.open[i]=1;S.cat66=1;G.ci=1;G.tab68='coins';renderSide.k68='';ui()});await w.waitForTimeout(700);
  const a=await w.evaluate(()=>{const L=$('#list'),th=$('.th72');const st0=JSON.stringify([S.open,G.ci,S.kat68]);th.click();const st1=JSON.stringify([S.open,G.ci,S.kat68]);
   const lb=$('.cc72.on .u78'),boss=$('.tr72 .cc72.boss');
   return {kh68:document.querySelectorAll('.kh68').length,tr:document.querySelectorAll('.tr72').length,cc:document.querySelectorAll('.tr72[data-k="0"] .cc72').length,
    btn:th.tagName==='BUTTON'||th.getAttribute('role')==='button'||!!th.getAttribute('tabindex'),same:st0===st1,scroll:L.scrollHeight<=L.clientHeight+1,
    c2:CATC[2][0],bar:lb?lb.textContent:'',boss:boss?getComputedStyle(boss,'::before').backgroundImage.includes('repeating-linear-gradient'):false,pri:document.querySelectorAll('.pri70').length,
    name:th.textContent,sz:['#left','#right','#mon','#list'].map(q=>{const e=$(q);return e.offsetWidth+'x'+(q==='#right'&&!S.shop67?'k':e.offsetHeight)})}});
  add('v72 tek koşu: 1 tepsi × 5 kart, eski akordeon yok, liste kaymaz',a.kh68===0&&a.tr===1&&a.cc===5&&a.scroll,JSON.stringify(a));
  add('v72 başlık düğme değil, tıklayınca durum değişmez, "Meteor" adı',!a.btn&&a.same&&/Meteor/.test(a.name),JSON.stringify({btn:a.btn,same:a.same,name:a.name}));
  add('v72/v75 paneller büyümedi (sol/sağ/monitör/liste aynı), lavanta #D4B8FF, seviye noktaları, boss çizgisi, ≤1 .pri70',JSON.stringify(a.sz)===JSON.stringify(sz0)&&a.c2==='#D4B8FF'&&a.bar!==''&&a.boss&&a.pri<=1,JSON.stringify({sz0,sz:a.sz,c2:a.c2,bar:a.bar,boss:a.boss,pri:a.pri}));
  const m=await w.evaluate(()=>{S.pr=2;S.cash=D(5e12);S.kat68=[1,1,0,0];for(let k=0;k<=2;k++)S.co[k]=1;for(let i=0;i<10;i++)S.open[i]=1;renderSide.k68='';ui();
   const tr=[...document.querySelectorAll('.tr72')],bg=tr.map(e=>getComputedStyle(e).getPropertyValue('--kt-acc').trim());
   const vis2=(S.kat68[2]=1,renderSide.k68='',ui(),document.querySelectorAll('.tr72').length);
   for(let i=10;i<15;i++)S.open[i]=1;S.food=0;S.over=0;renderSide.k68='';ui();const last=[...document.querySelectorAll('#list .tr72:last-child .tb72 > *')].pop();
   return {n:tr.length,ks:tr.map(e=>e.dataset.k).join(),bg,vis2,food:!!(last&&last.matches('[data-food]')),hw:$('#list .th72 .tt72 small').textContent}});
  add('v72 kâğıdı alınmamış katalog gizli, alınınca görünür; tepsiler farklı renk; ikram en altta',m.n===2&&m.ks==='0,1'&&new Set(m.bg).size===2&&m.vis2===3&&m.food,JSON.stringify(m));
  const wn=await w.evaluate(()=>{S.shop67=1;S.pz=0;ui();const cv=$('#room .wx73'),g=cv&&cv.getBoundingClientRect(),R=e=>e.getBoundingClientRect(),hit=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
   const rt=R($('#right')),mo=R($('#mon')),ct=R($('#catc'));return {cv:!!cv,rv:getComputedStyle($('#right')).visibility,right:!!g&&!hit(g,rt),mon:!!g&&!hit(g,mo),cat:!!g&&ct.left<g.right&&g.left<ct.right,h:g?Math.round(g.height/(innerWidth/1600)):0}});
  add('v73 oda penceresi kedinin arkasında, sağdaki mağaza paneline ve monitöre değmez, kısa (≤ 300)',wn.cv&&wn.rv==='visible'&&wn.right&&wn.mon&&wn.cat&&wn.h<=300,JSON.stringify(wn));
  add('v72 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
// v92: koşu 1 kaldıraç ipucu (bir kez, koşullar, TR/EN)
 if(SH()){for(const lg of ['tr','en']){const w=await open(b,{q:'?nomenu&lang='+lg,ctx:{viewport:{width:1600,height:900}}});
  const r=await w.evaluate(async()=>{S.fix=1;S.pr=0;S.lt92=0;S.shop67=1;S.open[1]=1;S.ll[0]=1;S.cash=D(60);const a=lt92.ok();lt92.run();await new Promise(r=>setTimeout(r,400));const t=($('#catsay66.on')||{}).textContent||'';const once=!lt92.ok();S.lt92=0;
   const neg=[()=>{S.cash=D(500)},()=>{S.ll[0]=2},()=>{S.pr=1},()=>{S.shop67=0},()=>{S.cash=D(30)}].every(f=>{const k={c:S.cash,l:S.ll[0],p:S.pr,s:S.shop67};f();const v=lt92.ok();S.cash=k.c;S.ll[0]=k.l;S.pr=k.p;S.shop67=k.s;return !v});
   return {a,once,neg,t:t.slice(0,24),tip:TIP79.some(x=>/Pebble/.test(x[0])&&x[1]())}});
  add('v92 kaldıraç ipucu ('+lg+'): koşulda bir kez, olumsuz koşullar, metin, ipucu notu',r.a&&r.once&&r.neg&&r.tip&&(lg==='tr'?/^Ember'e para/.test(r.t):/^Not enough for Ember/.test(r.t))&&w.errs.length===0,JSON.stringify(r));await w.context().close()}}
// v94: 12 küçük iyileştirme (kayıt, hata kaydı, dokunma, klavye, yedek, efekt sesi, ipucu, Hatıra damgası, koşu geçmişi, Bobby kumbara, rekor, TR/EN)
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});
  const r=await w.evaluate(async()=>{const P=Storage.prototype,o=P.setItem;let n=0,fail=0;P.setItem=function(k,v){if(k===KEY){n++;if(fail)throw new Error('QuotaExceededError')}return o.apply(this,arguments)};
   Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));const vis=n;dispatchEvent(new Event('pagehide'));const ph=n-vis;delete document.hidden;
   localStorage.removeItem('trading-idle-hata');fail=1;G.kf94=0;save();fail=0;P.setItem=o;const log=JSON.parse(localStorage.getItem('trading-idle-hata')||'[]').some(x=>/^save:/.test(x.m));
   v94.tick();const cs=[...document.querySelectorAll('#list .cc72')],kb=cs.length>0&&cs.every(x=>x.tabIndex===0&&x.getAttribute('role')==='button');
   G.mod='s';renderMod();const eb=$('#mb [data-set="evol"]');const e0=ev94();eb&&eb.click();const ev=!!eb&&e0===1&&ev94()===.25&&S.set.evol===0;S.set.evol=3;evApply94();
   const s=v94.exp(),bad=!v94.imp('{bozuk')&&localStorage.getItem(KEY)===s,good=v94.imp(s)&&localStorage.getItem(KEY)===s;window.__ns94=0;G.mod=null;renderMod();
   const tips=TIP79.filter(x=>!/okşa/.test(x[0])&&/Hatıra|basılı tut|yıldızını|Volatilite yükseltince/.test(x[0])).length;
   S.pr=1;v94.tick();const hm=!!document.querySelector('#list .th72[data-kh="0"] .hm94');
   S.rob=1;S.bw=0n;try{renderSide()}catch(e){}await new Promise(r=>setTimeout(r,1000));v94.tick();const pb1=!!$('#pb94')&&!$('#pb94').hidden;S.bw=D(1e9);v94.tick();const pb2=$('#pb94').hidden;
   S.bt94=D(2);const tr={open:true,w:'Sen',b:D(10),lv:1,st:D(10),free:false};G.curU=D(20);settle(tr,'manual');const rec=S.bt94===tr.pl&&tr.pl>D(2);
   S.runs=[{r:0,ms:7200000,pts:101,stars:{j:4,s:4}},{r:1,ms:2820000,pts:277}];S.patiT=300;S.pati=300;econSync();openTree(true);v94.tick();const rh=document.querySelectorAll('#ptree .rh94 > div').length;
   return {vis,ph,log,kf:!!G.kf94,kb,ev,bad,good,tips,hm,pb1,pb2,rec,rh}});
  add('v94 kayıt: gizlenince + pagehide kaydeder; kayıt hatası hata kaydına + uyarı',r.vis===1&&r.ph===1&&r.log&&r.kf,JSON.stringify(r));
  add('v94 klavye kartları, efekt sesi 4 kademe, kayıt kopyala/yükle (bozuk reddedilir)',r.kb&&r.ev&&r.bad&&r.good,JSON.stringify(r));
  add('v94 ipuçları 4, Hatıra damgası, Bobby kumbara işareti, rekor işlem, koşu geçmişi',r.tips===4&&r.hm&&r.pb1&&r.pb2&&r.rec&&r.rh===2,JSON.stringify(r));
  const ex=await w.evaluate(()=>{save();const x='{"v":53,"cash":"1n","dis":1}';localStorage.setItem(KEY,x);dispatchEvent(new Event('pagehide'));const keep=localStorage.getItem(KEY)===x;save();dispatchEvent(new Event('pagehide'));return {keep,own:localStorage.getItem(KEY)===window.__sv94}});
  add('v94 gizlenme/kapanma kaydı dışarıdan yazılan kaydı ezmez (göç testleri, başka sekme, kayıt yükleme)',ex.keep&&ex.own,JSON.stringify(ex));
  add('v94 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 if(SH()){const w=await open(b,{q:'?nomenu&lang=en',ctx:{viewport:{width:844,height:390}}});
  const r=await w.evaluate(async()=>{const hit=id=>{const e=document.getElementById(id),q=e.getBoundingClientRect(),cx=q.x+q.width/2,cy=q.y+q.height/2;return [[-12,0],[12,0],[0,-12],[0,12]].every(([x,y])=>{const t=document.elementFromPoint(cx+x,cy+y);return t===e||e.contains(t)})};
   const h=['pw79','gs79','rh69'].map(hit);const wait=t=>new Promise(r=>setTimeout(r,t));
   const scan=()=>{const tr=[];const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let x;while(x=tw.nextNode()){const s=x.nodeValue.trim(),e=x.parentElement;if(s&&s!=='Türkçe'&&/[ğüşıöçĞÜŞİÖÇ]/.test(s)&&e&&e.offsetParent!==null)tr.push(s.slice(0,30))}return tr};
   let t=scan();G.mod='s';renderMod();await wait(500);t=t.concat(scan());G.mod=null;renderMod();S.pr=1;S.runs=[{r:0,ms:7200000,pts:101,stars:{j:4,s:4}}];S.patiT=300;S.pati=300;econSync();openTree(true);v94.tick();await wait(500);t=t.concat(scan());
   return {h,tr:[...new Set(t)].slice(0,8)}});
  add('v94 telefon: güç/dişli/askı dokunma alanı ±12 px; EN ana ekran/Ayarlar/Prestij Türkçe kalıntı yok',r.h.every(Boolean)&&r.tr.length===0&&w.errs.length===0,JSON.stringify(r));await w.context().close()}
// v95: Prestij Merkezi — elle oyun düğümleri (otomatik satış yok), Pati ölçeği, göç, önizleme, etiket, ses, final ağacı + mühür
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});
  const r=await w.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t)),o={};
   o.n=TREE.length;o.nm=['tc7','tc9','tc12'].map(i=>tnode2(i).n).join(',');const e=econ(3,{tc7:2,tc9:1,tc12:2});o.off=!e.stop&&!e.tp&&!e.lk&&e.gL===.3&&e.gO===.4&&e.gS===.3;
   S.tree={tc7:1,tc9:1,tc12:1};econSync();ui();o.tpob=!document.querySelector('#tpob');
   o.sc=[0,1,2,3].every(r=>{const x=patiOf(r,{pj:30,n:6,jpp:0,gm:0,ach:1});return x.tot===Math.max(1,Math.round(x.raw*PSC[r]))});
   S.tree={tc7:1,tc12:1};econSync();G.trades=0;TMC={tr:{t0:0,b:D(10)},t:6,u:D(10)};const m1=tmod('Sen').g;G.trades=1;const m2=tmod('Sen').g;TMC={tr:{t0:0,b:D(10)},t:1,u:D(10)};const m3=tmod('Sen').g;TMC=null;
   o.tm=[m1/m3,m2/m3].map(x=>+x.toFixed(3)).join(',');
   S.pr=1;S.rp77=null;S.js=0;S.ss=0;S.open=COINS.map((_,i)=>i<5?1:0);o.rp=rp77().k[0].p;
   S.pz=0;S.over=0;S.tree={ot1:1,g1:1};S.pati=3;econSync();PTAB='tree';TRSEL2='tc2';openTree(true);await W(300);const pv=document.querySelector('#ptree .pv95 b');o.pv=!!pv&&+pv.textContent===pzCalc(1).tot;
   const nd=document.querySelector('#ptree [data-tn2="tc2"]');o.aria=nd?nd.getAttribute('aria-label'):'';
   const p0=S.pati;document.querySelector('#ptree [data-tbuy2]').click();await W(50);o.buy=S.tree.tc2===1&&S.pati===p0-1;
   closeTree();S.over=1;S.room81=1;try{icons68()}catch(er){}const pc=document.querySelector('#rc68 [data-ib68="pc"]');o.pc=!!pc&&pc.style.display!=='none';
   S.pati=5000;TRSEL2='tc4';openTree(true);await W(100);document.querySelector('#ptree [data-tbuy2]').click();await W(50);o.fbuy=S.tree.tc4===1;
   TREE.filter(n=>!n.tx).forEach(n=>S.tree[n.id]=n.c.length);openTree(true);await W(100);o.full=!!document.querySelector('#ptree .full95')&&v95.full95();closeTree();
   return o});
  add('v95 ağaç: 40 düğüm, Stop-Loss/Hedef Satış/Kâr Kilidi yerine Sabırlı Eller/Mavi Vurgun/Açılış Primi, otomatik satış anahtarı yok',r.n===40&&r.nm==='Sabırlı Eller,Mavi Vurgun,Açılış Primi'&&r.off&&r.tpob,JSON.stringify(r));
  add('v95 işlem: Sabırlı Eller ×1,15 (≥5 sn), Açılış Primi ×1,2 (turun ilk işlemi)',r.tm==='1.38,1.15',JSON.stringify(r));
  add('v95 Pati ölçeği (patiOf × PSC), basılı tut × PSC, önizleme = pzCalc, etiket Sv + Pati, 1 Pati ile alım',r.sc&&r.rp===3&&r.pv&&/, (Sv|Lv) 0\/4, 1 (Pati|Paws)$/.test(r.aria)&&r.buy,JSON.stringify(r));
  add('v95 final sonrası Prestij Merkezi açılır, ağaç alınır, tam ağaçta mühür',r.pc&&r.fbuy&&r.full,JSON.stringify(r));
  add('v95 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});
  await w.evaluate(()=>{delete S.pm95;S.pr=2;S.over=0;S.pz=0;S.runs=[{r:0,ms:1,pts:101},{r:1,ms:1,pts:277}];S.patiT=400;S.pati=50;S.tree={ot1:1,g1:1,tc2:3,ks1:2,tx1:1};S.cos.shop=1;
   localStorage.setItem(KEY,JSON.stringify(S,(k,v)=>typeof v==='bigint'?v+'n':v))});
  await w.reload();await w.waitForTimeout(1500);const a=await w.evaluate(()=>({pati:S.pati,patiT:S.patiT,pts:S.runs.map(x=>x.pts).join(','),tree:Object.keys(S.tree).sort().join(),pm:S.pm95}));
  await w.reload();await w.waitForTimeout(1200);const c=await w.evaluate(()=>({pati:S.pati,pts:S.runs.map(x=>x.pts).join(',')}));
  add('v95 göç: Pati yeni ölçeğe (10+75+6 = 91, dükkân −1), ağaç iade + sıfır (hediye, Tecrübe kalır), ikinci yüklemede tekrar etmez',a.pati===90&&a.patiT===91&&a.pts==='10,75'&&a.tree==='g1,ot1,tx1'&&a.pm===1&&c.pati===90&&c.pts==='10,75',JSON.stringify([a,c]));
  add('v95 göç sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
// v96: koşu 1 Pati 10..15, göç, fiş satırı, önizleme aralığı, rozet, ok tuşu; v97: final özeti, Yeni Oyun+, tekrar izleme, final Sıfırla
 if(SH()){const w=await open(b,{q:'?nomenu&lang=tr',ctx:{viewport:{width:1600,height:900}}});
  const r=await w.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t)),o={};
   o.pt=[patiOf(0,{}).tot,patiOf(0,{pj:26}).tot,patiOf(0,{pj:26,ach:4}).tot,patiOf(0,{pj:999,ach:9,gm:99}).tot].join(',');
   S.pm96=0;S.runs=[{r:0,pts:8}];const p0=S.pati|0;o.mig=[v96.pm96(),S.pati-p0,S.runs[0].pts,v96.pm96()].join(',');
   {const pz={r:0,base:8,cb:1,stars:{j:0,s:0,pj:0,ps:0},ach:[],achP:1,tot:10};const rw=pzRows67(pz);o.row=rw.reduce((s,x)=>s+x[2],0)===10&&rw.some(x=>x[0]==='Koşu 1 garantisi')}
   S.runs=[];S.pr=0;S.pz=0;S.over=0;S.tree={};PTAB='tree';openTree(true);await W(300);const pv=document.querySelector('#ptree .pv95');o.pv=!!pv&&/\(10–15\)/.test(pv.textContent);
   o.rc0=document.querySelectorAll('#ptree .rc96').length;
   S.runs=[{r:0,pts:12}];S.pr=1;openTree(true);await W(100);o.rc1=document.querySelectorAll('#ptree .rc96').length;
   const nd=document.querySelector('#ptree [data-tn2="tc2"]');nd.focus();nd.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));o.key=document.activeElement!==nd&&!!document.activeElement.dataset.tn2;
   closeTree();return o});
  add('v96 koşu 1 Pati 10..15 (patiOf kelepçe), göç pm96 farkı bir kez verir, fiş "Koşu 1 garantisi" toplamı tutar',r.pt==='10,10,14,15'&&r.mig==='2,2,10,-1'&&r.row,JSON.stringify(r));
  add('v96 önizleme (10–15), ilk prestijde 2 "Önerilen" rozet (öncesinde yok), ok tuşu düğüm değiştirir',r.pv&&r.rc0===0&&r.rc1===2&&r.key,JSON.stringify(r));
  await w.evaluate(()=>{S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;S.tree={tc2:2};econSync();ui();endGame()});await w.waitForTimeout(600);
  const q=await w.evaluate(async()=>{const W=t=>new Promise(r=>setTimeout(r,t)),o={};try{if(SK78.on&&SK78.stop)SK78.stop()}catch(e){}SK78.on=0;S.med79=1;st79().fed=1234;end87(true);await W(200);
   const sm=document.querySelector('#en87 .sm97');o.sum=!!sm&&/Beslenen: 1\.234/.test(sm.textContent)&&/Final Pati'si/.test(sm.textContent);o.ngb=!!document.querySelector('#en87 [data-ng97e]');
   o.focus=document.activeElement&&document.activeElement.classList.contains('pr87');
   document.querySelector('#en87 [data-ng97e]').click();await W(50);o.cf=!!document.querySelector('#en87 .cf97');document.querySelector('#en87 [data-ng97n]').click();
   document.querySelector('#en87 [data-en87="room"]').click();await W(1500);o.tp=S.tp97===1;
   const p0=S.pati;o.mp=(mp97(),!!document.querySelector('.mp97'));mp97(0);o.rp=v97.rp97();await W(800);o.on=SK78.on===1;try{fn81.go(5)}catch(e){}await W(1500);o.dp=S.pati-p0;try{roomBack81()}catch(e){}await W(300);
   openTree(true);await W(300);const pb=[...document.querySelectorAll('#ptree .pc-f button')].map(x=>x.dataset.rsp96?'r':x.dataset.ng97?'n':'');o.fb=pb.join('');
   document.querySelector('#ptree [data-rsp96]').click();await W(30);document.querySelector('#ptree [data-rsp96]').click();await W(50);o.rsp=Object.keys(S.tree).filter(k=>k!=='ot1'&&k!=='g1'&&!/^tx/.test(k)).length===0;
   const pt=S.pati;document.querySelector('#ptree [data-ng97]').click();await W(30);document.querySelector('#ptree [data-ng97]').click();await W(800);
   o.ng=S.pr===0&&!S.over&&S.ng97===1&&S.med79===1&&S.runs.length===0&&S.pati===pt&&!document.querySelector('#en87,#cr81');
   const p2=S.pati;S.pr=3;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;econSync();endGame();await W(200);o.again=S.pati>p2&&S.runs.length===1;try{if(SK78.on&&SK78.stop)SK78.stop()}catch(e){}return o});
  add('v97 son ekran: özet (beslenen, süre, final Pati), Yeni Oyun+ düğmesi + onay, odak ilk düğmede; odaya dönüşte ipucu bir kez',q.sum&&q.ngb&&q.focus&&q.cf&&q.tp,JSON.stringify(q));
  add('v97 madalya kutusu, finali tekrar izle başlar ve Pati vermez; final odada Sıfırla + Yeni Oyun+ (ağaç/Pati/madalya kalır, koşu 1), yeni finalde Pati yine gelir',q.mp&&q.rp&&q.on&&q.dp===0&&q.fb.includes('r')&&q.fb.includes('n')&&q.rsp&&q.ng&&q.again,JSON.stringify(q));
  add('v96/v97 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
// 3r-98) v98: isabet, komşular, gazete, rekor filmi, günün işleri, okşama, yıldız, yokluk, mevsim, final
 if(SH()){const w=await open(b,{q:'?nomenu&lang=tr',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.pr=1;S.cat66=1;S.shop67=1;S.rob=1;S.dt80=2;S.wi80=1;S.vt66=1;S.in76=1;S.op79=3;for(let i=0;i<4;i++)S.open[i]=1;S.cash=D(50000);S.en=1e4;S.rt=6e5;S.v98=undefined;save();econSync();ready();ui();VC98.next=1e12;VC98.snext=1e12});await W(700);
  const a=await w.evaluate(()=>{const c0=S.cash;start();const K=G.K,d=v98.ideal(K),tr=(t0,t1,o)=>Object.assign({w:'Sen',open:false,t0,t1,bf:ratioAt(K,t0),sf:ratioAt(K,t1)},o),A=l=>v98.acc(K,l);
   let mn=1e9;for(let i=0;i<=300;i++)for(let j=i;j<=300;j+=1)mn=Math.min(mn,d.R-ratioAt(K,j/20)/ratioAt(K,i/20));
   const r={per:A([tr(d.a,d.z)]).p,bad:A([tr(d.z,d.a)]).p,liq:A([tr(d.a,d.z,{liq:true})]).p,none:A([]),bot:A([tr(d.a,d.z,{w:'R'})]),mn,c:S.cash===c0};finish();return r});
  add('v98 isabet: kusursuz işlem ≥ %99, ters işlem ve tasfiye %0; işlemsiz ya da yalnız Bobby ise puan yok; ideal çift gerçekten en iyisi; para değişmez',a.per>=99&&a.bad===0&&a.liq===0&&a.none===null&&a.bot===null&&a.mn>=-1e-9&&a.c,JSON.stringify(a));
  await W(500);const f=await w.evaluate(async()=>{const Z=ms=>new Promise(r=>setTimeout(r,ms));ready();start();await Z(300);const p0=S.cash;G.tn=1;G.curU=priceU(1);buy();const d=v98.ideal(G.K),z=Math.max(2,d.z);const u=priceU(1)*2n;settle(G.pt,'el',7,u);const pl=S.cash-p0;finish();await Z(200);const e=document.querySelector('#receipt .ac98'),R=S.v98.rec;return {row:e&&e.textContent,over:e?e.scrollWidth-e.clientWidth:9,rec:R&&R.p.length,eq:R&&R.pl===pl,n:S.v98.ac.n,z}});
  add('v98 tur fişinde İsabet satırı; en kârlı işlemin 121 noktalı filmi kasaya giren tutarla kaydedilir',/İsabet%\d+ .*göz/.test(f.row||'')&&f.over<=1&&f.rec===121&&f.eq&&f.n===1,JSON.stringify(f));
  const c=await w.evaluate(()=>{const st=[];for(const tod of [0,1,2])for(const q of [0,1,2])for(const storm of [false,true])st.push({tod,w:q,storm:storm&&q===1});const sig=new Set(v98.NB.map(n=>v98.spr(n[0]).toDataURL()));return {n:v98.NB.length,ok:v98.NB.every(n=>st.some(s=>n[4](s))),any:st.every(s=>v98.NB.some(n=>n[4](s))),sig:sig.size,row:v98.NB.every(n=>n[6].length===16&&n[6].every(r=>!r||r.length===16)),pal:v98.NB.every(n=>n[6].join('').split('').every(k=>k==='.'||k==='k'||k==='e'||n[7][k]))}});
  add('v98 komşular: 12 farklı 16×16 çizim, renkleri tam; her biri en az bir havada gelir, her havada en az bir komşu var',c.n===12&&c.ok&&c.any&&c.sig===12&&c.row&&c.pal,JSON.stringify(c));
  await w.evaluate(()=>{hideReceipt(1);v98.spawn('ser')});await W(800);const bb=await w.evaluate(()=>{const r=document.querySelector('#vis98').getBoundingClientRect(),q=document.querySelector('#catc').getBoundingClientRect(),o=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left))/r.width;return {x:r.left+14,y:r.top+24,o,al:document.querySelector('#vis98').getAttribute('aria-label')}});
  await w.mouse.click(bb.x,bb.y);await W(300);const g=await w.evaluate(()=>({n:S.v98.nb.ser&&S.v98.nb.ser.n,al:document.querySelector('#vis98').getAttribute('aria-label'),say:document.querySelector('#catsay66').textContent,gz:has81('gzt')}));await w.mouse.click(bb.x,bb.y);await W(100);const g2=await w.evaluate(()=>S.v98.nb.ser.n);
  add('v98 komşuya gerçek tıklama: tanışılır (aynı ziyarette bir kez sayılır), kedi hikâyesini söyler, gazete masaüstüne gelir; kediyle ≤ %55 kutu örtüşmesi',bb.o<=.55&&bb.al==='Pencerede biri var'&&g.n===1&&g2===1&&g.al==='Serçe Limon'&&/^Serçe Limon: /.test(g.say)&&g.gz,JSON.stringify({bb,g,g2}));
  const tz=await w.evaluate(async()=>{const T=()=>{const q=document.querySelector('#vis98').getBoundingClientRect(),e=document.elementFromPoint(q.left+14,q.top+24);return !!(e&&e.id==='vis98')};const a=T();openTree(true,'tree');await new Promise(r=>setTimeout(r,200));const on=!!document.querySelector('#ptree.on'),b2=T();closeTree();await new Promise(r=>setTimeout(r,900));return {a,on,b2,c:T()}});
  add('v98 komşu ağaç ekranının üstüne çıkmaz, kapanınca yerinde durur',tz.a&&tz.on&&!tz.b2&&tz.c,JSON.stringify(tz));
  const cr=await w.evaluate(()=>{document.querySelector('#catsay66').textContent='';v98.pet.sup=0;const r=document.querySelector('#catc').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height*.6}});
  await w.mouse.click(cr.x,cr.y);await W(200);const t1=await w.evaluate(()=>({say:document.querySelector('#catsay66').textContent,pet:S.v98.pet|0}));
  await w.mouse.move(cr.x-30,cr.y);await w.mouse.down();for(let i=0;i<6;i++)await w.mouse.move(cr.x+(i%2?-35:35),cr.y+(i%3)*4,{steps:4});await W(200);const eye=await w.evaluate(()=>({on:!!v98.pet.on,c:/"eye":"c"/.test(CH.cat.key)}));await w.evaluate(()=>{document.querySelector('#catsay66').textContent=''});await w.mouse.up();await W(200);const t2=await w.evaluate(()=>({say:document.querySelector('#catsay66').textContent,pet:S.v98.pet|0}));
  add('v98 okşama: kısa tıklama ipucu verir (okşama saymaz), sürterek okşayınca gözler kapanır, bırakınca kedi konuşur, ipucu çıkmaz',!!t1.say&&t1.pet===0&&eye.on&&eye.c&&t2.pet===1&&!!t2.say&&t2.say!==t1.say,JSON.stringify({t1,eye,t2}));
  const j=await w.evaluate(()=>{const c0=S.cash,p0=S.pati;G.day98='2031-01-01';const a=JSON.stringify(v98.jobs().ids),b2=JSON.stringify(v98.jobs().ids);const J=v98.jobs();J.ids.forEach(i=>{v98.job(i,1)});const part=J.ok;J.ids.forEach(i=>v98.job(i,99));const r={same:a===b2,n:J.ids.length,un:new Set(J.ids).size,part,ok:J.ok,st:S.v98.st.slice(-1)[0],sure:S.v98.sure,money:S.cash===c0&&S.pati===p0};
   const all=new Set();for(let i=1;i<=28;i++){G.day98='2031-02-'+String(i).padStart(2,'0');v98.jobs().ids.forEach(x=>all.add(x))}r.all=all.size;r.neu=v98.jobs().ok===0&&Object.keys(v98.jobs().p).length===0;G.day98=undefined;const met=Object.keys(S.v98.nb);v98.st.id=null;const id=v98.spawn();r.fresh=!met.includes(id);return r});
  add("v98 günün üç işi: gün içinde sabit, ertesi gün yeni; üçü bitince damga ve tanışılmamış komşu; para ve Pati değişmez; 8 işin hepsi çıkar",j.same&&j.n===3&&j.un===3&&j.ok===1&&j.st==='2031-01-01'&&j.sure===1&&j.money&&j.all===8&&j.neu&&j.fresh,JSON.stringify(j));
  const y=await w.evaluate(async()=>{const Z=ms=>new Promise(r=>setTimeout(r,ms)),r={};v98.leave();await Z(600);v98.star();r.vis=!document.querySelector('#star98').hidden;v98.wish();r.rare=S.v98.rare;await Z(700);const id=v98.spawn();r.ender=['bay','kel'].includes(id);v98.leave();await Z(600);r.no=v98.away(6e5);r.aw=v98.away(36e5);r.pw=v98.st.paw;document.querySelector('#vis98').click();r.sure=S.v98.sure;r.se=[0,3,6,9,11].map(m=>v98.season(m)).join('');G.se98=0;v98.win(0);const k=document.querySelector('#win98').toDataURL();G.se98=6;v98.win(0);r.df=k!==document.querySelector('#win98').toDataURL();G.se98=undefined;G.mod='s';renderMod();r.q=v98.quiet();const b3=document.querySelector('#mb [data-set="amb98"]');b3.click();r.amb=S.set.amb;r.tx=b3.textContent;S.set.amb=undefined;G.mod='';renderMod();v98.dream(0);r.dr=!!document.querySelector('#drm98');return r});
  add('v98 kayan yıldızda dilek ender komşu getirir; 30 dk+ yoklukta pati izi, dokununca yeni komşu; 4 mevsim süsü farklı; Hava sesi ayarı; ayar açıkken sürpriz çıkmaz; Bobby rüya görür',y.vis&&y.rare===1&&y.ender&&!y.no&&y.aw&&y.pw===1&&y.sure===1&&y.se==='wsyaw'&&y.df&&y.q===false&&y.amb===0&&y.tx==='Kapalı'&&y.dr,JSON.stringify(y));
  await w.evaluate(()=>{goDesk79(0)});await W(300);await w.click('#dsk79 [data-it81="gzt"]');await W(300);const z=[];for(const k of ['m','g','k','f']){await w.click(`#app79 [data-gz98="${k}"]`);await W(200);z.push(await w.evaluate(()=>{const q=document.querySelector('.bd98');return [q.textContent.length>20,q.scrollWidth-q.clientWidth,document.querySelectorAll('.al98 .ok').length,document.querySelectorAll('.ca98 .td').length]}))}
  add('v98 Mahalle Gazetesi: simgesinden gerçek tıklamayla açılır; 4 sekme dolu, yana taşma yok; albümde tanışılanlar, takvimde bugün',z.every(q=>q[0]&&q[1]<=0)&&z[2][2]>=1&&z[1][3]===1,JSON.stringify(z));
  const n=await w.evaluate(()=>{const nb=Object.keys(S.v98.nb).length;S.st79.r.n=120;S.pz={r:1};newRun();const e=S.v98.ed;const r={ed:e.length,r:e[0]&&e[0].r,h:v98.head(e[0]),nb:Object.keys(S.v98.nb).length===nb,ra:S.v98.ra.n};save();return r});await w.reload();await W(1200);const n2=await w.evaluate(()=>({ed:S.v98.ed.length,bu:typeof S.v98.ed[0].bu,pl:typeof S.v98.rec.pl,nb:Object.keys(S.v98.nb).length}));
  add('v98 kayıt: yeni koşuda gazete baskısı arşive girer, komşular ve film kalır; yeniden yüklemede para alanları BigInt',n.ed===1&&n.r===1&&!!n.h&&n.nb&&n.ra===0&&n2.ed===1&&n2.bu==='bigint'&&n2.pl==='bigint'&&n2.nb>=1,JSON.stringify({n,n2}));
  const e9=await w.evaluate(()=>{S.over=1;end87(true);const q=document.querySelector('#en87 .nb98');return {c:q&&q.children.length,m:v98.met().length,t:document.querySelector('#en87 .sm97').textContent}});
  add('v98 son ekranda tanışılan komşular sıralanır',e9.c===e9.m&&e9.c>0&&/Komşular: \d+\/12/.test(e9.t),JSON.stringify(e9));add('v98 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3r-98t) v98 telefon + EN + hareket azaltma
 if(SH()){const w=await open(b,{q:'?nomenu&lang=en',ctx:{viewport:{width:844,height:390},isMobile:true,hasTouch:true}});const r=await w.evaluate(async()=>{const Z=ms=>new Promise(r=>setTimeout(r,ms));S.fix=1;S.dt80=2;S.cat66=1;S.cash=D(1000);S.set.rm=1;save();ui();VC98.next=1e12;v98.spawn('sar');await Z(300);const e=document.querySelector('#vis98'),q=e.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2),pb=parseFloat(getComputedStyle(e,'::before').height)*q.width/e.offsetWidth;v98.meet();const cl=e.className;await Z(100);v98.star();const st=document.querySelector('#star98').hidden;S.v98.nb.guv={n:1,t:1};goDesk79(0);openApp79('gzt');const o=[];for(const k of ['m','g','k','f']){document.querySelector(`[data-gz98="${k}"]`).click();await Z(80);const d=document.querySelector('.bd98');o.push(d.scrollWidth-d.clientWidth);if(/[çğışÇĞİŞ]/.test(document.querySelector('.gz98').textContent))o.push('TR:'+document.querySelector('.gz98').textContent.slice(0,80))}return {hit:!!h&&!!h.closest('#vis98'),pb,cl,st,o}});
  add('v98 telefon/EN: komşu dokunulabilir (alan ≥ 40 px), hareket azaltılınca zıplama ve yıldız yok; gazete taşmaz, çevrilmemiş metin yok',r.hit&&r.pb>=40&&!/hop98/.test(r.cl)&&r.st&&r.o.every(x=>x<=0)&&w.errs.length===0,JSON.stringify(r)+w.errs.join());await w.context().close()}
 // 3s) v73: gümüş metal, mağaza sağda, fiyatlar, büyüteç, Bobby yazısı, besleme çizgisi, pencere + hava, prestij metal, forma ölçüsü, hakem penaltısı
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1920,height:1080}}});
  await w.evaluate(()=>{S.fix=1;S.cash=D(5e6);for(let i=0;i<4;i++)S.open[i]=1;S.cat66=1;S.shop67=1;S.shopOn=1;S.auto68=1;G.ci=1;renderSide.k68='';ui()});await w.waitForTimeout(900);
  const a=await w.evaluate(()=>{const rgb=c=>{const m=(c.match(/[\d.]+/g)||[0,0,0]).map(Number);return /^color\(srgb/.test(c)?m.map(x=>x*255):m},hx=c=>'#'+rgb(c).slice(0,3).map(x=>Math.round(x).toString(16).padStart(2,'0')).join('').toUpperCase();
   const lum=c=>{const [r,g,b]=rgb(c).slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b},cr=(a,b)=>+((Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05)).toFixed(2);
   const cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim().toUpperCase(),cc=$('#list .cc72'),uh=$('.uh68'),tabs=[...document.querySelectorAll('#tabs68 button')].filter(e=>e.offsetParent).length;
   const sv=$('#up68 .uc68 .ui68 svg'),R=e=>e.getBoundingClientRect(),rt=R($('#right')),up=R($('#up68'));
   return {tab:G.tab68,tabs,shop:!!$('#right #shopc'),rv:getComputedStyle($('#right')).visibility,both:$('#up68').parentElement===$('#right')&&R($('#shop')).top>=up.bottom-2&&R($('#shop')).height>40,ups:document.querySelectorAll('#up68 .uc68').length,
    cimg:getComputedStyle(cc).backgroundImage,cv:hx(getComputedStyle($('#v62c .cv')).color),cvbg:hx(getComputedStyle($('#v62c')).backgroundColor),lc:hx(getComputedStyle(cc.querySelector('.pr72')).color),rc:hx(getComputedStyle($('#up68 .ub68')).color),sil:/#F2F4F7/i.test(v('--sv74b')),
    case:getComputedStyle($('#mon')).getPropertyValue('--mon-face-0').trim().toUpperCase(),face:getComputedStyle($('#mon')).getPropertyValue('--mon-face-1').trim().toUpperCase(),scr:[...document.querySelectorAll('#mon .sw71')].filter(e=>getComputedStyle(e).display!=='none').length,plate:v('--m73-plate'),well:v('--m73-well'),card:hx(getComputedStyle(cc).backgroundColor),ink:hx(getComputedStyle(cc.querySelector('.t78 b')).color),
    wellC:cr(getComputedStyle(uh).color,'rgb(216, 220, 225)'),lens:SVG68.wifi?(SVG68.wifi.match(/<(path|circle|line|rect|ellipse|polyline)\b/g)||[]).length:-1,box:Math.round(R($('#up68 .ui68')).width/(innerWidth/1600)),
    pac:(()=>{const p=$('#pac');return !p||!p.offsetParent||getComputedStyle(p).display==='none'||getComputedStyle(p).visibility==='hidden'})()}});
  add('v73/v75 solda sekme yok (G.tab68 coins), Yükseltmeler (3 kart) ve mağaza tek sağ panelde birlikte görünür',a.tab==='coins'&&a.tabs===0&&a.shop&&a.rv==='visible'&&a.both&&a.ups===3,JSON.stringify(a));
  add('v75/v77 renkler: kasa parlak gümüş, v77 bir tık koyu (#E4E7EB/#C9CED4, vida yok), coin kartı katalog renkli degrade (v78 yazı #F5F7FA, fiyat katalog tonlu açık), bakiye banka yeşili levhada fildişi (v106), sağda alınabilir fiyat gümüş plakada koyu yazı (v104)',a.case==='#E4E7EB'&&a.face==='#C9CED4'&&a.scr===0&&a.sil&&/gradient/.test(a.cimg)&&!/svg/.test(a.cimg)&&a.ink==='#F5F7FA'&&a.cv==='#F4F1E4'&&a.cvbg==='#12332A'&&/^#(FFFFFF|[C-F][0-9A-F]{5})$/.test(a.lc)&&/^#(10142A|9AA3AF|AEB7C3|8E97A3)$/.test(a.rc)&&a.wellC>=4.5,JSON.stringify(a));
  add('v79 Wi-Fi simgesi (3 yay + nokta, ≤ 4 şekil), simge kutusu ≤ 44; Bobby altında Aç/Tok yazısı yok',a.lens>0&&a.lens<=4&&a.box<=44&&a.pac,JSON.stringify({lens:a.lens,box:a.box,pac:a.pac}));
  const pr=await w.evaluate(()=>{const q=(x,y)=>Number(x)/Number(y),ok=(x,p,r)=>Math.abs(q(x,p)/r-1)<.06;   /* v108: tablo coin fiyatının sabit oranı; katalog ve koşu çarpanı yok */
   const W=[.2,.3,.5,.7,1.1,1.6,2.4,4],V=[.5,1.2,2.7,3.5],bad=[];COINS.forEach(c=>{c.ac.forEach((x,j)=>{if(!ok(x,c.p,W[j]))bad.push(c.n+' W'+(j+1))});if(!c.boss){if(c.costs.length!==(c.k?4:3))bad.push(c.n+' uzunluk');c.costs.forEach((x,j)=>{if(!ok(x,c.p,V[j]))bad.push(c.n+' V'+(j+1))})}});
   const S0=S.pr;for(const r of [0,1,2,3]){S.pr=r;econSync();COINS.filter(c=>!c.boss).forEach(c=>[5,10,20].forEach((k,j)=>{if(!ok(levC(c,j+1),c.p,k))bad.push('koşu '+(r+1)+' '+c.n+' K'+(j+1))}))}S.pr=S0;econSync();
   return {bad,p:COINS[0].costs.map(cp).join(),w:COINS[0].ac.map(cp).join(),l:[1,2,3].map(j=>cp(levC(COINS[0],j))).join()}});
  add('v108 fiyatlar: 20 coin × 4 koşu, Wi-Fi 0,2…4x, Volatilite 0,5/1,2/2,7(/3,5)x, Kaldıraç 5/10/20x; Pebble 5/12/27',pr.bad.length===0&&pr.p==='5,12,27'&&pr.w==='2,3,5,7,11,16,24,40'&&pr.l==='50,100,200',JSON.stringify(pr));
  const fd=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const b=$('#dbar');G.drink={t0:performance.now()};const t0=performance.now();drinkTick();const s=[];
   for(const t of [1000,2000,3000]){await W(t-(performance.now()-t0));const el=performance.now()-t0,p=+b.style.getPropertyValue('--p73');s.push([+(el/4000).toFixed(3),p,b.querySelector('::after')?1:0])}
   if(G.drink&&G.drink.raf)cancelAnimationFrame(G.drink.raf);G.drink=null;const h=parseFloat(getComputedStyle(b).height);const kids=[...b.children].filter(e=>getComputedStyle(e).display!=='none').length;
   return {s,h:+h.toFixed(1),kids,ln:b.classList.contains('ln73'),bg:getComputedStyle(b,'::after').content}});
  add('v73/v76 besleme çubuğu düz çizgi (yükseklik 4, tek öğe); başta hızlı sonda yavaş dolar, süre aynı (1-(1-t)^2,4, sapma < %5)',fd.ln&&Math.abs(fd.h-4)<.6&&fd.kids===0&&fd.s.every(([e,p])=>Math.abs(p-(1-Math.pow(1-e,2.4)))<.05),JSON.stringify(fd));
  const v77=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));
   const c0=S.cat66;S.cat66=0;cat66Sync();lc77();const clip=parseFloat($('#left').style.getPropertyValue('--lc77'))||0;S.cat66=c0||1;cat66Sync();lc77();
   const s0=S.shop67;S.shop67=0;lay73();const hc=parseFloat($('#right').style.height),hu=$('#up68').offsetHeight;S.shop67=s0;lay73();
   const keep={pr:S.pr,open:S.open.slice(),js:S.js,ss:S.ss,rp:S.rp77,pati:S.pati,patiT:S.patiT};
   S.pr=2;S.open=COINS.map((c,i)=>i<12?1:0);S.js=bit(0)|bit(5)|bit(10);S.ss=bit(10);S.rp77=null;const o=rp77();S.rp77={pr:2,c:o.c,j:o.j,s:o.s};const o2=rp77();S.pr=1;const o3=rp77();
   S.pr=1;S.rp77=null;restart76();await W(50);const dlg=!!$('#cf77');$('#cf77 [data-cf77="no"]').click();await W(50);const gone=!$('#cf77'),pt=S.pati===keep.pati;
   Object.assign(S,{pr:keep.pr,open:keep.open,js:keep.js,ss:keep.ss,rp77:keep.rp,pati:keep.pati,patiT:keep.patiT});
   document.querySelectorAll('#dw68,.rc67,#cf77').forEach(e=>e.remove());S.cash=D(1e9);G.st='ready';S.open[G.ci]=1;S.an[G.ci]=0;S.cl[G.ci]=Math.max(2,S.cl[G.ci]|0);SH68='';ui();await W(100);   /* v108: Wi-Fi'nin ön şartı yok */
   return {clip,hc,hu,tot:o.tot,tot2:o2.tot,tot3:o3.tot,dlg,gone,pt,ci:G.ci}});
  await w.click('#up68 [data-u68="aup68"]');await w.waitForTimeout(150);const an77=await w.evaluate(()=>S.an[G.ci]|0);
  add('v77: Yükseltmeler düğmesi gerçek tıklamayla alır; katalog açılmadan sol zemin bakiyede biter; mağaza kapalıyken sağ panel yalnız Yükseltmeler; Prestij\'e dön Pati 2/10/50 coin, 1/5/25 jackpot (mavi 2×), aynı seviyede bir kez; onay penceresi + Vazgeç',
   an77===1&&v77.clip>200&&v77.hc<=v77.hu+40&&v77.tot===258&&v77.tot2===0&&v77.tot3===18&&v77.dlg&&v77.gone&&v77.pt,JSON.stringify(Object.assign({an77},v77)));
  const wx=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),bad=[],nm=new Set();wx73.storm(0);for(let i=0;i<9;i++){try{wx73.set(i);wx73.draw();nm.add(wx73.state().name)}catch(e){bad.push(i+':'+e.message)}}
   let fl=0,sn='';try{wx73.storm(1);WX73.nf=0;wx73.draw();await W(100);wx73.draw();fl=wx73.fly();sn=wx73.state().name}catch(e){bad.push('st:'+e.message)}
   wx73.storm(0);wx73.set(1);S.set.rm=1;applyRm();WX73.parts.length=0;wx73.draw();const rmP=WX73.parts.length;S.set.rm=0;applyRm();wx73.set(null);wx73.storm(null);
   return {bad,n:nm.size,fl,sn,rmP}});
  add('v73 pencere hava durumu: 9 ayrı durum hatasız çizilir, fırtınada uçan nesne var, RM\'de parçacık yok',wx.bad.length===0&&wx.n===9&&wx.fl>0&&wx.rmP===0,JSON.stringify(wx));
  const ref=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.cos.own['fsk']=1;S.cos.eq.catKit='fsk';ui();for(let k=0;k<40&&!(REF.on&&REF.ph==='idle');k++)await W(100);
   $('#refc').click();await W(150);const b=$('#rb73'),t=b?b.textContent:'',on=!!b&&b.classList.contains('on');await W(2600);const off=!!b&&!b.classList.contains('on');S.cos.eq.catKit='';ui();
   return {t,on,off,en:I18N.en['Sarı-Kırmızı takım penaltı kazandı!'],role:$('#refc').getAttribute('role')}});
  add('v73 hakeme tıklayınca "Sarı-Kırmızı takım penaltı kazandı!" (EN: Yellow-Red team won a penalty!), 2,5 sn sonra kalkar',['Sarı-Kırmızı takım penaltı kazandı!','Yellow-Red team won a penalty!'].includes(ref.t)&&ref.on&&ref.off&&ref.en==='Yellow-Red team won a penalty!'&&ref.role==='button',JSON.stringify(ref));
  await w.evaluate(()=>{S.pr=1;S.patiT=400;S.pati=400;S.bp=999;S.cos.shop=1;S.pz={r:1,stars:{j:0,s:0,max:10,pj:0,ps:0},jp:0,gm:0,base:20,ach:[],achP:8,tot:20,ms:0,coins:10};econSync();TRSEL2='tc2';openTree(true,'tree')});await w.waitForTimeout(500);
  const pt=await w.evaluate(()=>{const cols=[...document.querySelectorAll('#ptree .tc67')],par=new Set(cols.map(e=>e.parentElement));const nd=$('#ptree .nd67'),cs=e=>getComputedStyle(e);
   return {cols:cols.length,one:par.size===1,sep:cols.some(e=>cs(e).boxShadow!=='none'||cs(e).borderLeftWidth!=='0px'||(cs(e).backgroundImage!=='none')),hdr:cols.some(e=>{const h=e.querySelector('header');return h&&(cs(h).backgroundImage!=='none'||!/, 0\)$|transparent/.test(cs(h).backgroundColor))}),
    nd:nd?cs(nd).backgroundImage:'',map:cs($('#ptree .k1map')).backgroundImage.includes('gradient')}});
  const kit=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));CTAB='kit';openTree(true,'shop');await W(300);const sz=()=>[...document.querySelectorAll('#ptree .ps-it.kit63 .ps-pv')].map(e=>Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)).join(',');
   const s0=sz(),cat0=$('#catc').width+'x'+$('#catc').height;for(const id of ['fsb','fsl','fbm','fkb','fsk'])S.cos.own[id]=1;S.cos.eq.catKit='fbm';openTree(true,'shop');await W(300);
   const s1=sz(),img=[...document.querySelectorAll('#ptree .ps-it.kit63 .kitpv img')].every(i=>{const r=i.getBoundingClientRect();return Math.abs(r.width-r.height)<=2||r.width<=r.height*1.6});
   return {s0,s1,img,dt:document.querySelectorAll('#ptree [data-try]').length,mir:document.querySelectorAll('#ptree .mir65').length,cat0}});
  add('v74 Pati Ağacı: dallar tek kutuda (≥ 3 sütun, ortak ebeveyn), sütun ayracı ve başlık kutusu yok, düğüm kutuları parlak gümüş degrade',pt.cols>=3&&pt.one&&!pt.sep&&!pt.hdr&&/rgb\(242, 244, 247\)/.test(pt.nd)&&pt.map,JSON.stringify(pt));
  add('v73 forma alınınca önizleme kartları büyümez/bozulmaz; Aynada dene yok',kit.s1.split(',').length===5&&kit.s1.split(',').every(x=>x===kit.s0.split(',')[0])&&kit.img&&kit.dt===0&&kit.mir===0,JSON.stringify(kit));
  add('v73 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3t) v78: yükseltme sırası (V→A dönüşümlü), coin açılışı = önceki coinin tüm V+A seviyeleri, mağaza öncesi sağ panel gizli, yeni kart, grafik çözünürlüğü, Kestirme, final sokak
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1920,height:1080}}});
  const v=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.fix=1;S.cat66=1;S.shop67=0;S.vt66=1;ui();lay73();await W(200);
   const rs=getComputedStyle($('#right')),hid=rs.visibility==='hidden'||$('#right').offsetHeight<20;
   S.shop67=1;S.open[0]=1;for(let i=1;i<20;i++)S.open[i]=0;S.cl[0]=1;S.an[0]=0;S.ll[0]=1;S.cash=D(1e6);G.ci=0;G.st='ready';SH68='';SH='';ui();lay73();await W(300);
   const lk=()=>[...document.querySelectorAll('#up68 .uc68')].map(e=>e.dataset.k+(e.classList.contains('lk68')?'L':'')).join(',');
   const ord=[lk()];const clk=k=>{const e=document.querySelector('#up68 [data-u68="'+k+'"]');if(e)e.click();return !!e};
   const seq=[];for(const k of ['aup68','aup68','cup','aup68','aup68','cup','aup68','aup68','aup68','aup68','cup']){seq.push(k+':'+(clk(k)?1:0));SH68='';ui();if(seq.length===2||seq.length===3)ord.push(lk())}ord.push(lk());
   const done=[S.cl[0],S.an[0]],op1=!!S.open[1]||document.querySelector('.cc78.nx')===null;
   const pb=[COINS[0].costs.map(cp).join('|'),COINS[0].ac?COINS[0].ac.map(cp).join('|'):''];
   S.open[1]=0;S.stp=0n;SH='';renderSide.k68='';ui();checkOpen();const op0=!!S.open[1],nx=$('#list .cc78.nx'),bw=$('#v62c .bw'),bar=bw?getComputedStyle(bw).visibility:'hidden';S.stp=needU(S.pr|0,1,E);checkOpen();const opT=!!S.open[1];S.open[1]=0;S.stp=0n;ui();
   const cv=$('#stage #cv'),q=cv.width/cv.offsetWidth,ir=getComputedStyle(cv).imageRendering;
   const tr=TREE.find(n=>n.id==='ks10');
   return {hid,ord,seq,done,op1,op0,opT,nx:!!nx,nob:$('#v62c').classList.contains('nob78'),bar,pb,q:+q.toFixed(2),ir,ks:tr.c.join('/'),sk:typeof sk78Start==='function'}});
  add('v78 mağaza kâğıdı tıklanmadan sağ panel (Yükseltmeler dahil) gizli',v.hid,JSON.stringify(v));
  add('v108 yükseltme sırası (ilk coin): Wi-Fi 2 → V1, Wi-Fi 4 → V2, Wi-Fi 8 → V3; başta Volatilite kilitli, Wi-Fi hiç kilitlenmez',v.pb[0]==='5|12|27'&&v.pb[1]==='2|3|5|7|11|16|24|40'&&/cupL/.test(v.ord[0])&&!/cupL/.test(v.ord[1])&&/cupL/.test(v.ord[2])&&!v.ord.some(o=>/aup68L/.test(o))&&v.seq.every(x=>/:1$/.test(x))&&v.done.join()==='4,8',JSON.stringify({pb:v.pb,ord:v.ord,seq:v.seq,done:v.done}));
  add('v79 coin 2 eski eşikle açılır (yükseltmeler tam olsa da eşik dolmadan açılmaz); eşik çubuğu görünür, "Sıradaki" kartı',!v.op0&&v.opT&&v.nx&&!v.nob&&v.bar==='visible',JSON.stringify({op0:v.op0,opT:v.opT,nx:v.nx,nob:v.nob,bar:v.bar}));
  add('v78 grafik kanvası en az 1,5× çözünürlük, yumuşak (piksel değil); Kestirme 70/420 (v99)',v.q>=1.45&&v.ir==='auto'&&v.ks==='70/420',JSON.stringify({q:v.q,ir:v.ir,ks:v.ks}));
  const f=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;econSync();ui();endGame();await W(4000);window.__finGo=1;await W(2500);for(let i=0;i<30&&!$('#sk78 canvas');i++)await W(200);   /* v85: hazırlık uzarsa 6 sn daha bekler; v80: oda aşaması → %40 (test kısayolu) → sokak */
   const c=$('#sk78 canvas');if(!c)return {c:false};const r=c.getBoundingClientRect();return {c:true,w:Math.round(r.width),h:Math.round(r.height),N:sk78.N,an:sk78.animals.length,skip:!!$('#sk78 .sk78b')}});
  if(f.c){const r=await w.evaluate(()=>{const c=$('#sk78 canvas').getBoundingClientRect();return [c.left,c.top,c.width,c.height]});for(let i=0;i<10;i++){await w.mouse.click(r[0]+r[2]*(.2+.06*i),r[1]+r[3]*.62);await w.waitForTimeout(500)}
   f.fed=await w.evaluate(()=>sk78.fed);await w.waitForTimeout(9000);f.fed2=await w.evaluate(()=>sk78.fed);await w.evaluate(()=>fn81.go(5));await w.waitForTimeout(2600);await w.click('#sk78 .sk78b');await w.waitForTimeout(3600);await w.click('#sk78 .sk78b');await w.waitForTimeout(1500);f.end=await w.evaluate(()=>!!($('#cr81')||$('#en87')))}   /* v81e: dünyada Atla kapanışa, ikinci Teşekkürler ekranına */
  add('v78 final sokak: kanvas ekranı kaplar, hayvanlar gelir, tıklayınca beslenir, Atla → Teşekkürler',f.c&&f.w>=1500&&f.N>=8&&f.fed2>=1&&f.end===true,JSON.stringify(f));
  add('v78 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3u) v79a: Wi-Fi ping kademeleri, gecikmeli emir (gerçek tıklama), donma, bağlantı hatası, ping göstergesi, modem, genlik −%25, eşik ×1,5
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});
  const v=await w.evaluate(()=>{const K=genK(1,32,1,0),amp=[1.3,4.7,9.1,13.9].every(t=>Math.abs((ratioAt(K,t)-1)-.75*(ratioAt1(K,t)-1))<1e-9),row=i=>Array.from({length:9},(_,a)=>v108.ping(i,a));
   const need=[[0,1],[0,2],[0,3],[1,1],[1,2],[1,3],[1,4]].map(([i,l])=>vW108(COINS[i],l)).join(),dn=r=>r.every((x,j)=>!j||x<r[j-1]);
   return {amp,k:[AMP79,WMAX79,AMAX].join(','),f:row(0).join(),o:row(1).join(),b:row(4).join(),same:[5,10,15].every(i=>row(i).join()===row(0).join()),dn:dn(row(0))&&dn(row(1)),need,d:[v108.dly(0,0),v108.dly(1,0),v108.dly(1,8)].join()}});
  add('v79/v108 genlik ×0,75; ping coin başına 8 seviye: ilk coin 100 → 4, diğerleri 200 → 4, her seviyede düşer; Volatilite kilidi 2/4/8 ve 2/4/6/8; gecikme = ping/500',v.amp&&v.k==='0.75,8,8'&&/^100,.*,4$/.test(v.f)&&/^200,.*,4$/.test(v.o)&&/^200,.*,4$/.test(v.b)&&v.same&&v.dn&&v.need==='2,4,8,2,4,6,8'&&v.d==='0.2,0.4,0',JSON.stringify(v));
  await w.evaluate(()=>{S.fix=1;S.wi80=1;S.introDone=1;S.cat66=1;S.shop67=1;S.cash=D(500);S.open=COINS.map((c,i)=>i<1?1:0);S.an=COINS.map(()=>0);S.cl[0]=1;G.ci=0;G.lev=1;ready();ui();/* ilk bekleyen emri sayfanın içinde yakala: ağır makinede dışarıdan okuma geç kalıyor */window.__p1=[];let was=null;(function f(){const p=PD79.pend;if(p&&p!==was)window.__p1.push({k:p.k,tc:p.t-p.d,pt:!!G.pt});was=p;requestAnimationFrame(f)})()});
  await w.click('#main');await w.waitForTimeout(700);
  const d0=await w.evaluate(()=>({st:G.st,d:dly79(),png:$('#png79').textContent,n:$('#png79').dataset.n,c:$('#png79').dataset.c,vis:getComputedStyle($('#png79')).display}));
  await w.click('#main');
  await w.waitForTimeout(600);const d1=await w.evaluate(()=>Object.assign({n:window.__p1.length},window.__p1[0]));const d2=await w.evaluate(()=>({pt:!!G.pt,t0:G.pt?G.pt.t0:-1,pt0:G.pt?Number(G.pt.b)===Number(priceU(G.pt.t0)):false}));
  await w.click('#main');await w.waitForTimeout(600);const d3=await w.evaluate(()=>window.__p1[1]||{});const d4=await w.evaluate(()=>({pt:!!G.pt}));
  add('v79/v108 Pebble, Wi-Fi 0: ping ~100 ms, gerçek tıklamada al/sat 0,2 sn bekler, tıklama + gecikme anındaki fiyattan dolar; göstergede 2 çubuk',d0.st==='active'&&d0.d===.2&&/^(9|1[01])\d* ms/.test(d0.png)&&d0.n==='2'&&d0.vis!=='none'&&d1.k==='b'&&!d1.pt&&d2.pt&&Math.abs(d2.t0-d1.tc-.2)<.12&&d2.pt0&&d3.k==='s'&&d3.pt&&!d4.pt,JSON.stringify({d0,d1,d2,d3,d4}));
  const d5=await w.evaluate(()=>{finish();S.an[0]=8;ready();ui();buy();const t1=G.st;start();const p=v108.ping(0,8);buy();return {p,pt:!!G.pt,pend:!!PD79.pend,t1}});
  add('v79/v108 Wi-Fi tamken ping 4, gecikme yok; kod içi alımlar (oto satış, testler) hiç gecikmez',d5.p===4&&d5.pt&&!d5.pend,JSON.stringify(d5));
  const e8=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));finish();S.open[1]=1;S.an=COINS.map(()=>0);G.ci=1;ready();ui();await W(400);const x=$('#png79'),o={t:x.textContent,n:x.dataset.n,c:x.dataset.c,dis:$('#main').disabled,pop:!!document.querySelector('#ce79')};start();o.st=G.st;o.d=dly79();
   const m=$('#main').getBoundingClientRect(),p=x.getBoundingClientRect();o.left=p.right<=m.left+1;o.mid=Math.abs((p.top+p.bottom)/2-(m.top+m.bottom)/2)<12;finish();S.an[1]=8;ready();ui();await W(700);o.t8=x.textContent;o.c8=x.dataset.c;S.an[1]=0;return o});
  add('v108 Ember, Wi-Fi 0: ping ~200 kırmızı, tur yine başlar (bağlantı penceresi ve donma yok); ping Al düğmesinin hemen solunda; Wi-Fi 8 → 4 ms yeşil',/^(19|20|21)\d ms/.test(e8.t)&&e8.c==='r'&&e8.n==='1'&&!e8.dis&&!e8.pop&&e8.st==='active'&&e8.d===.4&&e8.left&&e8.mid&&/^[3-5] ms/.test(e8.t8)&&e8.c8==='y',JSON.stringify(e8));
  const cs=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const o={};G.ci=1;S.cash=D(95);G.st='ready';ready();ui();await W(150);start();o.a=[G.st,$('#main').disabled,$('#note').textContent];S.cash=D(100);ready();ui();await W(150);start();o.b=G.st;finish();G.ci=0;S.cash=D(9);ready();ui();await W(150);start();o.c=[G.st,$('#note').textContent];S.cash=D(500);G.ci=0;ready();ui();return o});
  add('v108 tur parası: 95 $ ile 100 $\'lık coin başlamaz, 100 $ ile başlar; 9 $ ile Pebble da başlamaz ve oyuncuya yol gösterilir',cs.a[0]==='ready'&&/100/.test(cs.a[2])&&cs.b==='active'&&cs.c[0]==='ready'&&/10/.test(cs.c[1])&&cs.c[1].length>20,JSON.stringify(cs));
  const md=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.an[0]=4;ui();await W(1200);const m=$('#mdm79'),r=m.getBoundingClientRect(),dk=$('#dk76'),dkv=!dk||getComputedStyle(dk).display==='none';
   const cv=document.createElement('canvas');cv.width=32;cv.height=24;cv.getContext('2d',{willReadFrequently:true});const sig=new Set();let empty=0;
   for(let g=0;g<40;g++){mdmDraw79(cv,g,1,3);const d=cv.getContext('2d').getImageData(0,0,32,24).data;let h=0,n=0;for(let i=0;i<d.length;i+=4){if(d[i+3]){n++;h=(h*31+d[i]*7+d[i+1]*3+d[i+2]+i)%1000000007}}if(n<60)empty++;sig.add(h)}
   S.an=COINS.map(()=>8);S.open=COINS.map(()=>1);const g160=mdmG79();S.an=COINS.map(()=>0);S.open=COINS.map((c,i)=>i<1?1:0);const g0=mdmG79();await W(200);
   return {w:Math.round(r.width),h:Math.round(r.height),dkv,uniq:sig.size,empty,g160,g0}});
  add('v79 modem masada (desk76 dükkân/kâğıt gizli); 40 ayrı görünüm (4 Wi-Fi\'de bir), W=160 → 39',md.w>=60&&md.h>=45&&md.dkv&&md.uniq===40&&md.empty===0&&md.g160===39&&md.g0===0,JSON.stringify(md));
  const nr=await w.evaluate(()=>{S.wt79=3;S.wf79=1;const p=S.pr;S.pz={r:0};try{newRun()}catch(e){}S.pr=p;return {wt:S.wt79,wf:S.wf79,an:S.an.slice(0,3).join()}});
  add('v79 yeni koşuda wt79/wf79 korunur, Wi-Fi sıfırlanır',nr.wt===3&&nr.wf===1,JSON.stringify(nr));
  add('v79a sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3v) v79b + v79c: ayrı kasalar, para kutusu satırları, göç; güç düğmesi, ekrandaki ayar, prestij basılı tut + tavan, masaüstü ve 12 uygulama
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});
  const k=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.fix=1;S.rob=1;S.robOn=1;S.en=99;S.bw=0n;G.be79=0;let say='';const bb=bobBubble;bobBubble=(h)=>{say=String(h)};
   const st=stakeOf('bobby',0);G.ci=0;const t0=openTrade('Bobby',1,0,COINS[0].p,1);const t1=openTrade('Bobby',1,0,COINS[0].p,1);bobBubble=bb;
   S.bw=st*3n;const t2=openTrade('Bobby',1,0,COINS[0].p,1);const bwA=S.bw;if(t2)settle(t2,'time',1,COINS[0].p*2n);const bwB=S.bw;
   S.cash=D(1000);ui();goal62();await W(100);const rows=n=>[...document.querySelectorAll('#v62c .wl79>div')].filter(e=>getComputedStyle(e).display!=='none').length;const r2=rows();
   S.spc=1;goal62();const r3=rows();S.rob=0;S.spc=0;goal62();const r1=rows();S.rob=1;S.spc=1;goal62();
   const bar=document.querySelector('#v62c .bw');const bt=bar?bar.innerText.trim():'x';
   return {t0:!!t0,t1:!!t1,say:say.slice(0,8),t2:!!t2,bwA:String(bwA),bwB:String(bwB),st:String(st),r1,r2,r3,bt}});
  add('v79 Bobby kasası: boşken işlem açmaz ve uyarır (45 sn\'de bir), dolunca açar; kâr Bobby kasasına yazılır',!k.t0&&!k.t1&&/Hav|Woof/.test(k.say)&&k.t2&&BigInt(k.bwB)>BigInt(k.bwA),JSON.stringify(k));
  add('v79 para kutusu 1 / 2 / 3 satır; ince çubukta yazı yok',k.r1===0&&k.r2===1&&k.r3===2&&k.bt==='',JSON.stringify(k));
  const rb=await w.evaluate(()=>{S.spc=1;S.rb=[{a:1,v:1,ci:0}];S.rw=0n;const rt={ci:0,K:genK(0,NPT(0),1,0),tl:[],tr:null,pl:0n};rOpen(0,rt,1);const e1=!rt.tr&&rt.empty===1;S.rw=D(100);rOpen(0,rt,1);const op=!!rt.tr,a=S.rw;rSettle(rt,2);return {e1,op,back:S.rw>a}});
  add('v79 robotlar Otomasyon kasasıyla: boşsa bekler, sonuç kasaya yazılır',rb.e1&&rb.op&&rb.back,JSON.stringify(rb));
  await w.evaluate(()=>{S.rob=1;S.spc=0;S.rb=[];S.open=COINS.map((c,i)=>i<1?1:0);S.cash=D(1000);S.bw=0n;delete S.wl79;save()});await w.reload();await w.waitForTimeout(1500);
  const mg2=await w.evaluate(()=>({bw:String(S.bw),cash:String(S.cash),wl:S.wl79}));
  await w.evaluate(()=>save());await w.reload();await w.waitForTimeout(1500);const mg4=await w.evaluate(()=>({bw:String(S.bw),cash:String(S.cash)}));
  add('v79 kasa göçü (wl79): ana kasanın %10\'u Bobby\'ye bir kez; ikinci yüklemede değişmez',mg2.bw==='1000000'&&mg2.cash==='9000000'&&mg2.wl===1&&mg4.bw==='1000000'&&mg4.cash==='9000000',JSON.stringify([mg2,mg4]));
  const bk=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.fix=1;S.rob=1;S.spc=1;['bnk','oto'].forEach(k=>{if(!item81(k))S.dk81.it.push({k,x:-1,y:-1,in:null});S.dk81.got[k]=1});S.cash=D(1000);S.bw=0n;ui();openApp79('bnk');await W(50);const el=$('#app79 .ab79');const r=[];
   el.querySelector('[data-pc="10"]').click();el.querySelector('[data-go]').click();r.push(String(S.bw));el.querySelector('[data-pc="50"]').click();el.querySelector('[data-go]').click();r.push(String(S.bw));
   el.querySelector('[data-pc="100"]').click();el.querySelector('[data-go]').click();r.push(String(S.cash));
   el.querySelector('[data-bt="out"]').click();const i=el.querySelector('input');i.value='12a34567';i.dispatchEvent(new Event('input',{bubbles:true}));const iv=i.value;el.querySelector('[data-go]').click();r.push(iv,String(S.cash),String(S.bw));
   i.value='25';i.dispatchEvent(new Event('input',{bubbles:true}));el.querySelector('[data-bt="in"]').click();return r});
  add('v79 banka: %10 / %50 / Hepsi / elle (yalnız rakam, kasadan fazlası girilmez) BigInt doğru',bk.join()==='1000000,5500000,0,1000,10000000,0',JSON.stringify(bk));
  const pw=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.dt80=2;S.wi80=1;closeApp79();const o=$('#os79');o.querySelector('#dsk79').hidden=true;S.fix=1;S.set.pw=1;G.st='ready';ui();await W(300);
   const g=$('#gs79'),p=$('#png79'),sc=$('#screen').getBoundingClientRect(),gr=g.getBoundingClientRect(),pr=p.getBoundingClientRect();const inS=gr.left>=sc.left&&gr.right<=sc.right&&gr.top>=sc.top&&gr.bottom<=sc.bottom;
   const left=pr.right<=gr.left+1;const room=[...document.querySelectorAll('#ic68 .ib68')].filter(e=>getComputedStyle(e).display!=='none').map(e=>e.dataset.ib68).join();g.click();const md=G.mod==='s';G.mod=null;renderMod();
   const c0=getComputedStyle($('#pw79')).backgroundColor;G.st='active';$('#pw79').click();const dur=PW79();G.st='ready';$('#pw79').click();await W(50);const off=!PW79(),c1=getComputedStyle($('#pw79')).backgroundColor;
   G.uin79=1;start();G.uin79=0;const st=G.st;$('#pw79').click();await W(700);const boot=!$('#off79').hidden&&$('#off79').classList.contains('boot79')&&/TI-70/.test($('#off79').textContent)&&!!$('#off79 .pw81');await W(1100);const on=boot&&PW79()&&!deskOn79()&&!appOn79()&&$('#off79').hidden;   /* v81: açılış ekranı 1,5 sn, sonra her zaman Trading */
   S.fix=0;S.set.pw=1;const sk=($('#catsay66')||{}).textContent;$('#pw79').click();const say=($('#catsay66')||{}).textContent;const nf=PW79();S.fix=1;
   return {inS,left,room,md,c0,dur,off,c1,st,on,nf,say:(say||'').slice(0,12)}});
  add('v79 açma kapama: yeşil / kırmızı, tur sırasında kapanmaz, kapalıyken Başla çalışmaz; v81: açılış ekranı (TI-70 + pati) sonra Trading; onarılmadan çalışmaz',pw.c0==='rgb(31, 203, 143)'&&pw.dur&&pw.off&&pw.c1==='rgb(255, 90, 106)'&&pw.st==='ready'&&pw.on&&pw.nf&&/onaral|fix it/i.test(pw.say),JSON.stringify(pw));
  add('v79 ayarlar ekranın sağ üstünde, ping hemen solunda; odada yalnız prestij düğmesi',pw.inS&&pw.left&&pw.md&&!/ach|set/.test(pw.room),JSON.stringify(pw));
  const ds=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.fix=1;S.rob=0;S.spc=0;S.cos.shop=0;S.dk81.it=S.dk81.it.filter(i=>!['bnk','oto'].includes(i.k));goDesk79(0);await W(100);const n=document.querySelectorAll('#dsk79 .dg81 .ic81').length+document.querySelectorAll('#dsk79 .tr81').length,lk=[...document.querySelectorAll('#dsk79 .ic79.lk')].map(e=>e.dataset.ap79).join();
   const bkh=$('#bk79').hidden;openApp79('bnk');const lockOpen=!$('#app79').hidden;S.rob=1;S.spc=1;S.cos.shop=1;['bnk','oto'].forEach(k=>{if(!item81(k))S.dk81.it.push({k,x:-1,y:-1,in:null});S.dk81.got[k]=1});const r=[];
   for(const [k] of AP79){if(k==='trs'||(['gzt','hsp','saa','rhb','bya','rdy'].includes(k)&&!has81(k))||k==='sec'||MGK81.includes(k))continue;goDesk79(1);openApp79(k);await W(30);r.push(k==='trd'?!deskOn79()&&!appOn79():k==='shp'?!!G.treeOn&&$('#ptree').classList.contains('so79'):k==='dgr'?deskOn79()&&G.fd81==='dgr':appOn79()===k);if(k==='shp'){const tt=document.querySelector('#ptree [data-ptab="tree"]');r.push(!tt||getComputedStyle(tt).display==='none');closeTree()}}
   openApp79('dft');const bkv=!$('#bk79').hidden;document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));await W(30);const esc=deskOn79();
   $('#bk79').click();goDesk79(1);openApp79('wx');$('#bk79').click();const back=deskOn79()&&!appOn79()&&G.fd81==='dgr';G.fd81=null;   /* v81: Diğer'deki uygulamadan geri → masaüstü, klasör penceresi açık */
   const cc=document.querySelector('#list .cc78');if(cc)cc.click();const toTrd=!deskOn79()&&!appOn79();
   goDesk79(0);openApp79('trd');G.st='active';$('#bk79').click();const stay=!deskOn79();G.st='ready';
   return {n,lk,bkh,lockOpen,r:r.join(),bkv,esc,back,toTrd,stay}});
  add('v79 masaüstü: uygulamalar (v81: masaüstünde 6 simge + çöp, gerisi Diğer\'de; Bobby Bankası / Otomasyon yüklü değil, Pati Dükkânı kilitli), hepsi açılır, dükkânda ağaç yolu yok',ds.n===7&&ds.lk==='shp'&&!ds.lockOpen&&!/false/.test(ds.r),JSON.stringify(ds));
  add('v79 geri düğmesi ve Esc masaüstüne döner (Diğer\'deki uygulamada önce klasöre); coin kartı Trading\'i açar; tur sırasında Trading\'den çıkılmaz',ds.bkh&&ds.bkv&&ds.esc&&ds.back&&ds.toTrd&&ds.stay,JSON.stringify(ds));
  const dt=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.ml79={};S.achN68=1;S.dk81.nb={};goDesk79(0);deskRender79();await W(50);const m=!!document.querySelector('#dsk79 [data-ap79="mail"] .bd79'),a=!!document.querySelector('#dsk79 [data-ap79="ach"] .bd79');openApp79('wx');bk79();const bd=$('#bk79 i').classList.contains('on');
   await W(1700);openApp79('mail');await W(30);for(const id of [...document.querySelectorAll('#app79 [data-ml]')].map(b=>b.dataset.ml)){const b=document.querySelector('#app79 [data-ml="'+id+'"]');if(b)b.click()}goDesk79(1);deskRender79();const m2=!!document.querySelector('#dsk79 [data-ap79="mail"] .bd79');S.achN68=0;
   const js=[];for(let i=0;i<40;i++){joke81();js.push($('#catsay66').textContent)}const rep=js.some((t,i)=>i&&t===js[i-1]);return {m,a,bd,m2,jk:new Set(js).size,rep}});
  add('v79 sarı noktalar: Posta (okunmamış), Başarımlar ve geri düğmesi; v81: çöpe tıklayınca 4 şakadan biri, arka arkaya aynısı gelmez',dt.m&&dt.a&&dt.bd&&!dt.m2&&dt.jk===4&&!dt.rep,JSON.stringify(dt));
  const cm=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));localStorage.removeItem('trading-idle-foto');openApp79('cam');await W(150);for(let i=0;i<14;i++){$('#app79 [data-sh]').click()}
   const F=JSON.parse(localStorage.getItem('trading-idle-foto')||'[]');const im=new Image();im.src=F[0].d;await new Promise(r=>{im.onload=r;im.onerror=r});const main=localStorage.getItem('trading-idle-save')||'';
   localStorage.removeItem('trading-idle-foto');goDesk79(1);return {n:F.length,w:im.naturalWidth,h:im.naturalHeight,inMain:/data:image/.test(main)}});
  add('v79 kamera: fotoğraf ayrı anahtarda (trading-idle-foto), en çok 12, 320×180; ana kayıt şişmez',cm.n===12&&cm.w===320&&cm.h===180&&!cm.inMain,JSON.stringify(cm));
  const pc=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));goDesk79(0);closeApp79();$('#os79 #dsk79').hidden=true;S.pr=1;S.rp77=null;S.open=COINS.map((c,i)=>i<8?1:0);S.js=bit(0)|bit(5)|bit(6);S.ss=bit(5);G.st='ready';ui();icons68();await W(1100);
   const b=document.querySelector('#ic68 [data-ib68="pc"]');const lab=b.querySelector('.pl79 small').textContent;const o=rpCap79();return {vis:getComputedStyle(b).display!=='none',lab,tot:o.tot,raw:o.raw,cap:o.cap}});
  const pb=await w.$('#ic68 [data-ib68="pc"]');const bx=await pb.boundingBox();await w.mouse.move(bx.x+bx.width/2,bx.y+bx.height/2);await w.mouse.down();await w.waitForTimeout(90);await w.mouse.up();await w.waitForTimeout(80);
  const tp=await w.evaluate(()=>({tap:document.querySelector('#ic68 [data-ib68="pc"]').classList.contains('tap79'),cf:!!$('#cf77'),tree:!!G.treeOn}));
  await w.mouse.down();await w.waitForTimeout(1400);await w.mouse.up();const cf=await w.evaluate(()=>{const d=$('#cf77');const r=d?{h:d.querySelector('h3').textContent,v:d.querySelector('.cf77t b').textContent,ok:d.querySelector('[data-cf77="ok"]').textContent}:null;if(d)d.querySelector('[data-cf77="no"]').click();return r});
  add('v79 prestij düğmesi: kısa tık → kırmızı "Basılı tut", hiçbir şey olmaz; 1,2 sn → onay penceresi, Pati düğmede ve pencerede aynı, onay düğmesi düz cümle',pc.vis&&tp.tap&&!tp.cf&&!tp.tree&&cf&&/Prestije dön|Return to prestige/.test(cf.h)&&pc.lab.startsWith('+'+pc.tot)&&cf.v.startsWith('+'+pc.tot)&&/^(Evet, dön|Yes, return)$/.test(cf.ok),JSON.stringify([pc,tp,cf]));
  add('v79 prestij Pati\'si ikram Pati\'sinin %50\'sini geçmez',pc.tot<=pc.cap&&pc.cap>0&&(pc.raw<=pc.cap||pc.tot===pc.cap),JSON.stringify(pc));
  const nr=await w.evaluate(()=>{S.ds79={intro:1,apps:{x:1}};S.ml79={r:{l1:1}};S.jk79={o:[1],p:0};S.bw=D(5);S.rw=D(5);const p=S.pr;try{newRun()}catch(e){}S.pr=p;return {ds:!!(S.ds79&&S.ds79.intro),ml:!!(S.ml79.r&&S.ml79.r.l1),jk:!!S.jk79,bw:String(S.bw),rw:String(S.rw)}});
  add('v79 yeni koşu: ds79/ml79/jk79 korunur, kasalar sıfırlanır',nr.ds&&nr.ml&&nr.jk&&nr.bw==='0'&&nr.rw==='0',JSON.stringify(nr));
  add('v79b/c sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3w) v79d + v79e: başarım sayacı; kedi Volatilite eğitimi (spot, para yetmezse kasa 0); ikram kapağı (4 hareket, Enter, RM, açılmadan dökülmez); katalog kâğıdı (gömülü el yazısı, hale, sürüklenir)
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const net=[];w.on('request',r=>{const u=r.url();if(!/^(file|data|blob):/.test(u))net.push(u)});
  const ac=await w.evaluate(()=>{const A=ac79();ACH79.forEach(x=>{A[x.id]={t:0,c:0}});A.n={};const b0=S.bp|0;G.ci=0;S.open[0]=1;G.st='active';
   const tr={w:'Sen',open:true,b:COINS[0].p,lv:1,st:D(1),t0:0};settle(tr,'sell',1,COINS[0].p*3n);const n=ac79().n;return {trd:n.trd|0,tim:n.tim|0,bp:(S.bp|0)===b0,kmb:acTier79(ACH79.find(x=>x.id==='kmb'))}});
  add('v79d sayaç: kârlı işlem Tüccar ve Kusursuz Zamanlama sayaçlarını artırır, puan kendiliğinden verilmez',ac.trd===1&&ac.tim===200&&ac.bp&&ac.kmb===0,JSON.stringify(ac));
  await w.evaluate(()=>{G.st='ready';S.fix=1;S.cv79=0;S.shop67=1;S.shopOn=1;G.ci=0;S.open[0]=1;S.cl[0]=1;S.an[0]=2;S.cash=D(40);ui();cv79Start()});await w.waitForTimeout(600);
  const c0=await w.evaluate(()=>{const sp=$('#cv79o .sp79'),c=document.querySelector('#up68 .uc68[data-k="cup"]'),b=c&&c.querySelector('[data-u68]');if(!sp||!c||!b)return {err:[!!sp,!!c,!!b]};const a=sp.getBoundingClientRect(),q=c.getBoundingClientRect(),r=b.getBoundingClientRect(),cost=COINS[0].costs[0];
   return {cover:a.left<=q.left+1&&a.right>=q.right-1&&a.top<=q.top+1&&a.bottom>=q.bottom-1,pu:b.classList.contains('pu79'),price:c.textContent.includes(cp(cost))||c.textContent.includes(fmt62(cost)),bx:r.left+r.width/2,by:r.top+r.height/2,ox:q.left-30,oy:q.top+q.height/2}});
  let c1={};if(!c0.err){await w.mouse.click(c0.ox,c0.oy);await w.waitForTimeout(200);const mid=await w.evaluate(()=>({cl:S.cl[0],on:!!$('#cv79o')}));await w.mouse.click(c0.bx,c0.by);await w.waitForTimeout(500);
   c1=await w.evaluate(()=>({cl:S.cl[0],cash:String(S.cash),on:!!$('#cv79o'),cv:S.cv79,pu:document.querySelectorAll('.pu79').length}));c1.mid=mid}
  add('v79e kedi eğitimi: spot Volatilite kartını çevreler, yalnız fiyat düğmesi çalışır; gerçek fiyat ödenir (v108: 40 − 5 = 35 $), yükseltme alınır',!c0.err&&c0.cover&&c0.pu&&c0.price&&c1.mid.cl===1&&c1.mid.on&&c1.cl===2&&c1.cash==='350000'&&!c1.on&&c1.cv===1&&c1.pu===0,JSON.stringify({c0,c1}));
  const g={};for(const r of [0,1,2,3]){const o=await w.evaluate(async r=>{G.st='ready';S.over=0;S.pr=r;S.food=1;S.op79=-1;op79Close();op79Open();await new Promise(z=>setTimeout(z,650));const P=G.op79,c=$('#op79 canvas');if(!P||!c)return null;const q=c.getBoundingClientRect();return {id:P.id,l:q.left,t:q.top,k:q.width/c.width,sc:P.sc,pad:P.pad}},r);
   if(!o){g[r]='açılmadı';continue}const at=(px,py)=>[o.l+px*o.k,o.t+py*o.k],s=o.sc,p=o.pad,mv=async(a)=>{for(const [x,y] of a)await w.mouse.move(x,y)};
   if(o.id==='su'){const cx=p+6*s,cy=p+1.5*s,R=4*s,pts=[];for(let a=0;a>=-620;a-=12){const t=a*Math.PI/180;pts.push(at(cx+R*Math.cos(t),cy+R*Math.sin(t)))}await w.mouse.move(...pts[0]);await w.mouse.down();await mv(pts);await w.mouse.up()}
   else if(o.id==='sut'){const a=at(p+6*s,p+2*s);await w.mouse.move(...a);await w.mouse.down();const pts=[];for(let i=1;i<=12;i++)pts.push(at(p+6*s,p+2*s-i*4));await mv(pts);await w.mouse.up()}
   else if(o.id==='ton'){await w.mouse.click(...at(p+11.5*s,p));const cx=p+8*s,cy=p+2*s,pts=[];for(let a=0;a<=380;a+=10){const t=a*Math.PI/180;pts.push(at(cx+7.4*s*Math.cos(t),cy+2.1*s*Math.sin(t)))}await w.mouse.move(...pts[0]);await w.mouse.down();await mv(pts);await w.mouse.up()}
   else{const pts=[];for(let i=0;i<=20;i++)pts.push(at(p+i*s*.9,p+6*s));await w.mouse.move(...pts[0]);await w.mouse.down();await mv(pts);await w.mouse.up()}
   await w.waitForTimeout(900);g[r]=await w.evaluate(r=>({id:G.op79?G.op79.id:'',op:S.op79===r,gone:!$('#op79')}),r);g[r].id=o.id}
  const ek=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));op79Close();S.pr=1;S.food=1;S.op79=-1;op79Open();const a=!!$('#op79');dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));const mid=S.op79===1;dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));await W(900);
   const ent=S.op79===1&&!mid&&a;op79Close();S.set.rm=1;S.pr=2;S.op79=-1;op79Open();const c=$('#op79 canvas');c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:5,clientY:5}));await W(900);const rm=S.op79===2;S.set.rm=0;
   S.pr=0;S.food=1;S.op79=-1;S.over=0;G.st='ready';ui();try{sackIntro()}catch(e){}await W(300);const bs=$('#bigsack');let sack={bs:!!bs};if(bs){const r=bs.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;bs.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:x,clientY:y}));dispatchEvent(new PointerEvent('pointerup',{bubbles:true,clientX:x,clientY:y}));await W(150);
    sack={bs:true,ov:!!$('#op79'),food:S.food,pour:!!G.pour,op:S.op79===0};op79Close()}return {ent,rm,sack}});
  add('v79e ikram kapağı: su (çevir), süt (yukarı çek), ton (halka + çevir), mama (yırt) gerçek fareyle açılır; Enter adımları; RM tek dokunuş; açılmadan dökülmez (torbaya dokunmak açma odağını getirir)',
   [0,1,2,3].every(r=>g[r]&&g[r].op&&g[r].gone)&&g[0].id==='su'&&g[1].id==='sut'&&g[2].id==='ton'&&g[3].id==='mama'&&ek.ent&&ek.rm&&ek.sack.bs&&ek.sack.ov&&ek.sack.food===1&&!ek.sack.pour&&!ek.sack.op,JSON.stringify({g,ek}));
  await w.evaluate(()=>{S.fix=1;G.tab68='coins';S.pr=1;econSync();S.kat68=[1,0,0,0];S.co[1]=1;ui();v108.open('cat1')});await w.waitForTimeout(600);
  const k0=await w.evaluate(async()=>{await document.fonts.ready;const h=$('#list .th72[data-kh="1"]'),b=h&&h.querySelector('b,h3')||h,s=$('.sh108');return {h:!!h,tx:h?h.textContent:'',font:h?[...h.querySelectorAll('*')].map(e=>getComputedStyle(e).fontFamily).find(f=>/Caveat79/.test(f))||'':'',ok:document.fonts.check('700 27px Caveat79'),sh:!!s,pe:s?getComputedStyle(s).pointerEvents:'',paper:!!$('#dw68'),k:S.kat68[1]}});
  add('v79e/v108 katalog başlığı el yazısı gömülü font (ağ isteği yok), altında boss adı; parıltı tıklamayı engellemez, kâğıt yok',k0.h&&/2/.test(k0.tx)&&/Magnetar/.test(k0.tx)&&/Caveat79/.test(k0.font)&&k0.ok&&net.length===0&&k0.sh&&k0.pe==='none'&&!k0.paper&&k0.k===1,JSON.stringify({k0,net:net.slice(0,3)}));
  add('v79d/e sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3x) v81e: büyük final (İstanbul) — sokak zinciri, aşamalar (mahalle, gerçek kıyılı Boğaz, bulutlu uzaklaşma, dünya), küre %100 → başarım, kapanış, Teşekkürler, Odaya dön + altın kaplama, yenileme, Atla, RM, telefon
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  const go=async()=>{await w.evaluate(()=>{S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui();endGame();setTimeout(()=>sk78Start(false),300)});await W(3200)};
  await go();const r=await w.evaluate(()=>{const c=$('#sk78 canvas').getBoundingClientRect();return [c.left,c.top,c.width,c.height]});for(let i=0;i<8;i++){await w.mouse.click(r[0]+r[2]*(.25+.07*i),r[1]+r[3]*.62);await W(400)}await W(9000);
  const z=await w.evaluate(()=>{const c=$('#sk78 canvas');return {st:fn81.stage,fa:fn81.fedA,hf:fn81.homeFill,hs:fn81.houseFills.filter(v=>v>0).length,hd:!!document.querySelector('#sk78 .hd78'),q:+(c.width/c.getBoundingClientRect().width).toFixed(2),SC:fn81.SC,cls:$('#sk78').className}});
  add('v81e/v82 sokak: tıklanan mamayı yiyen hayvan doyar, yalnız bizim ev altınla dolar (diğer evler boş); (v102) üstte yazı yok; kanvas devicePixelRatio ölçekli, sanat pikseli tam sayı',z.st===1&&z.fa>=1&&z.hf>0&&z.hs===0&&!z.hd&&z.q>=.99&&Number.isInteger(z.SC)&&/fn81/.test(z.cls),JSON.stringify(z));
  const s=[];const snap=async()=>s.push(await w.evaluate(()=>({st:fn81.stage,fed:Math.round(fn81.fed),fr:+fn81.frac.toFixed(3)})));
  await W(500);await snap();const on0=0,on1=1;   /* v86: yakın İstanbul (2. aşama) kalktı */
  await w.evaluate(()=>fn81.go(3));await W(3700+1500);await snap();   /* v88: sokak → İstanbul 3,2 sn */const b3=await w.evaluate(()=>({fe:fn81.ferries.length,sq:fn81.squares.length,f:fn81.frac}));await w.evaluate(()=>{const q=fn81.squares[3];fn81.tap(q.x,q.y)});await W(3000);const f31=await w.evaluate(()=>fn81.frac);
  await w.evaluate(()=>fn81.go(4));await W(3900+2200);   /* a1: uzaklaşma 3,4 sn (kesme 1,2 idi) */const z4=await w.evaluate(()=>({st:fn81.stage,zp:fn81.zoomPlan,tr:fn81.trn}));await w.evaluate(()=>fn81.go(5));await W(2700+1500);await snap();const g0=await w.evaluate(()=>({f:fn81.frac,rot:fn81.rot}));await W(1500);const g1=await w.evaluate(()=>({f:fn81.frac,rot:fn81.rot,fed:fn81.fed}));
  add('v81e aşamalar: sokak → mahalle (patlama mama örtüsü yayar) → Boğaz (gerçek kıyı, vapurlar, yağmur altın yayar) → (v85) Avrupa ve Türkiye → dünya (döner, altın yayılır); sayaç artar',
   s[0].st===1&&s[1].st===3&&b3.fe>=3&&b3.sq===16&&f31>b3.f&&z4.st===4&&z4.tr<0&&z4.zp&&z4.zp.to===4&&s[2].st===5&&g1.f>g0.f&&g1.rot!==g0.rot&&s[0].fed<s[1].fed&&s[1].fed<s[2].fed&&g1.fed>1e7,JSON.stringify({s,on0,on1,b3,f31,z4,g0,g1}));
  await w.evaluate(()=>fn81.fill(5));await W(2600);const d=await w.evaluate(()=>({dny:fn81.dny,ph:fn81.phase,ach:ac79().n.dny|0,t:ac79().dny.t,med:S.med79,fed:String(S.st79.fed),fin:S.fin81}));
  await w.waitForFunction(()=>{const e=$('#sk78 .ht79f');return e&&+getComputedStyle(e).opacity>.95},null,{timeout:12000}).catch(()=>{});const tx=await w.evaluate(()=>({o:getComputedStyle($('#sk78 .ht79f')).opacity,t:$('#sk78 .ht79f').textContent}));
  let ac=0;for(let i=0;i<48&&!ac;i++){await W(250);ac=await w.evaluate(()=>!!$('#cr81'))}const spk={ac,nt:await w.evaluate(()=>!!$('#nt102')),bl:await w.evaluate(()=>'balcony' in fn81||'speech' in fn81)};   /* v102: balkon yok; jenerik gece göğünün üstünde kendiliğinden akar */
  const e=await w.evaluate(()=>{const c=$('#cr81'),txt=c?c.textContent:'',th=c?[...c.querySelectorAll('section')].find(x=>/^Teşekkürler|^Thank/.test(x.querySelector('h3')&&x.querySelector('h3').textContent)):null;
   return {cr:!!c,h2:c&&c.querySelector('h2').textContent,dev:/Tuna Tanrıkulu/.test(txt)&&/Hüseyin Bulut/.test(txt),dash:th?th.querySelectorAll('p').length:0,crew:/Bobby/.test(txt)&&/Martılar|Seagulls/.test(txt),kv:c?c.querySelectorAll('.kv81').length:0,lic:/Open Font License/.test(txt)&&/Natural Earth/.test(txt),im:c?c.querySelectorAll('img').length:9,bg:getComputedStyle(c).backgroundColor,
    endt:getComputedStyle($('#endt')).display,btn:c?[...c.querySelectorAll('[data-cr81]')].map(b=>b.dataset.cr81).join():'',again:/Yeniden Oyna|Play again/.test(txt),md:!!$('#md79'),gold:document.documentElement.hasAttribute('data-gold')}});
  const sc=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const y0=cr81.y;await W(2000);const y1=cr81.y;$('#cr81 [data-cr81="fast"]').click();await W(1000);const y2=cr81.y;
   const v=$('#cr81 .crv81');v.dispatchEvent(new WheelEvent('wheel',{deltaY:300,bubbles:true,cancelable:true}));const y3=cr81.y;return {d1:Math.round(y1-y0),d2:Math.round(y2-y1),wh:Math.round(y3-y2)}});
  await w.evaluate(()=>{const s=$('#cr81 [data-cr81="skip"]');s&&s.click()});await W(300+1500+4800);const en=await w.evaluate(()=>({en:!!$('#en87'),nt:!!$('#nt102'),b:[...document.querySelectorAll('#en87 [data-en87]')].map(b=>b.dataset.en87).join(),ty:$('#en87 .ty87')&&$('#en87 .ty87').textContent,ch:$('#en87 .ch87')?+getComputedStyle($('#en87 .ch87')).opacity:0}));
  add('v81e küre %100 → başarım 16 hazır, kapanış "Tüm sokak hayvanları doydu." → (v88) konuşma yok, (v102) balkon yok, jenerik gece göğünde kendiliğinden akar (fotoğraf ve "yeniden izle" düğmesi yok): geliştiriciler, ekip, yolculuk, lisanslar → Geç → aynı gecenin üstünde el yazısı Teşekkürler + Odaya dön / Ana ekrana dön; madalya + altın kaplama',
   d.dny&&d.ach===1&&d.t===1&&d.med===1&&BigInt(d.fed)>8000000000n&&+tx.o>.9&&/Tüm sokak hayvanları doydu|Every street animal is fed/.test(tx.t)&&spk.ac&&spk.nt&&!spk.bl&&en.en&&en.nt&&en.b==='room,menu'&&/Teşekkürler|Thank you/.test(en.ty)&&en.ch>.9&&e.cr&&e.h2==='Trading Idle'&&e.im===0&&/rgba\(0, 0, 0, 0\)|transparent/.test(e.bg)&&e.dev&&e.dash===0&&e.crew&&e.kv>=10&&e.lic&&e.endt==='none'&&e.btn==='fast,skip'&&!e.again&&e.md&&e.gold,JSON.stringify({d,tx,spk,en,e}));
  add('v81e jenerik (v102) ≈44 px/sn akar, Hızlandır ×4, tekerlekle kayar',sc.d1>=60&&sc.d1<=110&&sc.d2>=120&&sc.wh>=250,JSON.stringify(sc));
  await w.evaluate(()=>$('#en87 [data-en87="room"]').click());await W(900);
  const rb=await w.evaluate(()=>({end:$('#end').classList.contains('on'),cr:!!$('#cr81')||!!$('#en87')||!!$('#nt102'),sk:!!$('#sk78'),room:S.room81,fall:$('#mon').classList.contains('fall'),gold:document.documentElement.hasAttribute('data-gold'),desk:deskOn79(),md:!!$('#md79'),mk:window.m81&&m81.k}));
  add('v81e "Odaya dön": oda final sonrası açılır (monitör çalışır, masaüstü açık, madalya, altın kaplama), final müziği susar',!rb.end&&!rb.cr&&!rb.sk&&rb.room===1&&!rb.fall&&rb.gold&&rb.desk&&rb.md&&!rb.mk,JSON.stringify(rb));
  const gc=await w.evaluate(()=>{const hx=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))},rgb=s=>(s.match(/\d+(\.\d+)?/g)||[]).slice(0,3).map(Number),lum=c=>{const a=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]},
    con=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};const cs=getComputedStyle(document.documentElement),t=hx(cs.getPropertyValue('--pri75t').trim());
    const m=getComputedStyle($('#mon')).getPropertyValue('--mon-face-1').trim();return {pt:cs.getPropertyValue('--pri75t').trim(),c1:+con(t,hx('#FFE7A8')).toFixed(2),c2:+con(t,hx('#FFC54D')).toFixed(2),c3:+con(t,hx('#B8860B')).toFixed(2),mon:m}});
  add('v81e altın kaplama: gümüş değişkenler altına döner (monitör kasası, düğme), yazı koyu kahve; kontrast açık/orta altında ≥ 4,5',gc.pt.toUpperCase()==='#3B2A12'&&gc.c1>=4.5&&gc.c2>=4.5&&/F5D27C/i.test(gc.mon),JSON.stringify(gc));
  const tg=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.cos.shop=1;PTAB='shop';CTAB='stk';openTree(true);await W(200);const b=$('#ptree [data-gold81]');const r={sh:!!b};if(b){b.click();await W(150)}r.off=!document.documentElement.hasAttribute('data-gold');r.set=S.set.gold81;
   $('#ptree [data-gold81]').click();await W(150);r.on=document.documentElement.hasAttribute('data-gold');closeTree();G.mod='s';renderMod();await W(150);r.row=!!$('#mb [data-set="gold81"]');G.mod=null;renderMod();return r});
  add('v81e altın kaplama aç/kapa: Pati Dükkânı ve Ayarlar → Görünüm (S.set.gold81)',tg.sh&&tg.off&&tg.set===0&&tg.on&&tg.row,JSON.stringify(tg));
  await w.reload();await W(2500);const rl=await w.evaluate(()=>({end:$('#end').classList.contains('on'),cr:!!$('#cr81'),gold:document.documentElement.hasAttribute('data-gold')}));
  await w.evaluate(()=>{S.room81=0;save()});await w.reload();await W(2500);const rl2=await w.evaluate(()=>({cr:!!$('#en87'),end:$('#end').classList.contains('on')}));
  add('v81e yenileme: odaya dönülmüşse oda (altın), dönülmemişse Teşekkürler ekranı',!rl.end&&!rl.cr&&rl.gold&&rl2.cr&&rl2.end,JSON.stringify({rl,rl2}));
  await w.evaluate(()=>{try{$('#cr81').remove()}catch(e){}try{$('#en87').remove()}catch(e){}SK78.stop&&SK78.stop();S.over=0;S.done=0;S.med79=0;S.fin81=0;S.room81=0;ac79().n.dny=0;ac79().dny={t:0,c:0};$('#end').classList.remove('on','cr81on');$('#endt').classList.remove('on');$('#endblack').classList.remove('on')});await go();
  const k=[];for(let i=0;i<4;i++){await W(2300);await w.click('#sk78 .sk78b');await W(3000);k.push(await w.evaluate(()=>fn81.stage))}await W(300);   /* v86: 4 fotoğraf; Atla ilk 2 sn ve kesme/levha sırasında kapalı */const k2=await w.evaluate(()=>({ph:fn81.phase,dny:ac79().n.dny|0,fin:S.fin81}));
  await w.click('#sk78 .sk78b');await W(1500);k2.cr=await w.evaluate(()=>!!$('#cr81')||!!$('#en87'));
  add('v81e Atla her aşamayı geçer (sokak → … → dünya → kapanış), dünya sayılmaz (başarım 16 yok); kapanışta Atla → jenerik (v88)',k.join()==='3,4,5,5'&&k2.ph==='close'&&k2.dny===0&&k2.fin===6&&k2.cr,JSON.stringify({k,k2}));
  await w.evaluate(()=>{try{$('#cr81').remove()}catch(e){}try{$('#en87').remove()}catch(e){}SK78.stop&&SK78.stop();S.over=0;S.done=0;S.room81=0;S.fin81=0;S.med79=0;S.set.rm=1;applyRm&&applyRm();$('#end').classList.remove('on','cr81on')});await go();await w.evaluate(()=>{fn81.go(4)});await W(2500);
  const rm=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const a=fn81.zoomN;fn81.go(5);const kd=fn81.trnKind;await W(600);const r0=fn81.rot;await W(800);return {cap:fn81.cap,rot:fn81.rot===r0,st:fn81.stage,z:a===0&&kd==='fade'}});
  await w.evaluate(()=>{SK78.stop&&SK78.stop();S.set.rm=0;applyRm&&applyRm()});
  add('v81e RM: parçacık havuzu ≤ 400, küre kendiliğinden dönmez, uzaklaşma yerine sakin geçiş',rm.cap<=400&&rm.rot&&rm.st===5&&rm.z,JSON.stringify(rm));
  add('v81e sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:844,height:390},isMobile:true,hasTouch:true}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui();endGame();setTimeout(()=>sk78Start(false),300)});await W(3000);const m=[];
  m.push(await w.evaluate(()=>+fn81.ms.toFixed(1)));for(const n of [2,3,4,5]){await w.evaluate(n=>fn81.go(n),n);await W(n===4?1800:3500);m.push(await w.evaluate(()=>+fn81.ms.toFixed(1)))}
  const sz=await w.evaluate(()=>({W:fn81.W,H:fn81.H,SC:fn81.SC}));
  add('v81e telefon (844×390): kare başına iş ≤ 33 ms her aşamada (≥ 30 fps bütçesi)',m.every(x=>x>0&&x<=33),JSON.stringify({m,sz}));
  await w.evaluate(()=>{fn81.fill(5)});await W(12000);await w.evaluate(()=>{const b=$('#sk78 .sk78b');b&&b.offsetParent&&b.click()});await W(1500);await w.evaluate(()=>{const s=$('#cr81 [data-cr81="skip"]');s&&s.click()});await W(1500+4800);const ce0=await w.evaluate(()=>{const e=$('#en87');if(!e)return {e:false};const bs=[...e.querySelectorAll('[data-en87]')].map(b=>b.getBoundingClientRect());return {e:true,in:bs.every(r=>r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.left>=-1),bh:Math.min(...bs.map(r=>Math.round(r.height)))}});add('a1 telefonda son ekran: düğmeler ekranın içinde, ≥ 44 px',ce0.e&&ce0.in&&ce0.bh>=44,JSON.stringify(ce0));
  add('v81e telefon sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3y) v80: Wi-Fi tanıtımı (ping bozuk/kapalı/tanıtım öncesi gizli, ilk Wi-Fi = modem), odak aracı, masaüstü sol üst + Diğer + çöp sağ altta, yazılabilir not, ipucu kedide,
 //     masaüstü tanıtımı (geri düğmesi odaklı), ikram kapağı tarifi (çıkış yok), final oda aşaması %40 → harita, tıklamasız besleme, eski kayıt göçü
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  const a0=await w.evaluate(()=>({wi:S.wi80,dt:S.dt80,png:getComputedStyle($('#png79')).display,mdm:!!$('#mdm79')&&getComputedStyle($('#mdm79')).display!=='none',t:dly79()}));
  await w.evaluate(()=>{S.fix=1;S.cat66=1;S.shop67=1;S.shopOn=1;S.cv79=1;S.cl[0]=2;S.cash=D(100);ui()});await W(300);
  const a1=await w.evaluate(()=>({png:getComputedStyle($('#png79')).display,t:dly79(),wf:($('#upc68 .uc68[data-k="aup68"] .lv68 small')||{}).textContent}));
  add('v80 Wi-Fi: oyun başında modem ve ping yok, ilk işlemlerde gecikme yok; Wi-Fi kartının ilk seviyesi "Satın al"',a0.wi===0&&a0.dt===0&&a0.png==='none'&&!a0.mdm&&a0.t===0&&a1.png==='none'&&a1.t===0&&/Satın al|Buy/.test(a1.wf||''),JSON.stringify({a0,a1}));
  await w.evaluate(()=>wi80Intro());await W(500);
  const a2=await w.evaluate(()=>({png:getComputedStyle($('#png79')).display,t:dly79(),fc:!!$('#fc80'),tx:$('#fc80 .tx80 p').textContent,sp:(()=>{const s=$('#fc80 .sp80').getBoundingClientRect(),p=$('#png79').getBoundingClientRect();return s.left<=p.left&&s.right>=p.right&&s.top<=p.top&&s.bottom>=p.bottom})()}));
  await w.mouse.click(700,450);await W(450);const a3=await w.evaluate(()=>FC80.step());await w.keyboard.press('Enter');await W(200);const a4=await w.evaluate(()=>FC80.on?FC80.step():2);
  await w.evaluate(()=>{S.an[0]=1;ui()});await W(1000);const a5=await w.evaluate(()=>({mdm:getComputedStyle($('#mdm79')).display,fc:FC80.on,say:($('#catsay66')||{}).textContent}));
  await w.evaluate(()=>{S.fix=0;ui()});await W(300);const a6=await w.evaluate(()=>getComputedStyle($('#png79')).display);await w.evaluate(()=>{S.fix=1;ui();pwTog79()});await W(300);const a7=await w.evaluate(()=>getComputedStyle($('#png79')).display);await w.evaluate(()=>pwTog79());await W(1800);
  add('v80 Kedi interneti anlatır: odak ping\'in üstünde, (v83) her yere dokununca ya da Enter ile ilerler; sonra ping görünür ve etkilidir; ilk Wi-Fi\'de modem gelir; bozuk ya da kapalıyken ping gizli',a2.png!=='none'&&a2.t>0&&a2.fc&&a2.sp&&a3===1&&a4===2&&a5.mdm!=='none'&&!a5.fc&&/Modem/i.test(a5.say||'')&&a6==='none'&&a7==='none',JSON.stringify({a2,a3,a4,a5,a6,a7}));
  // masaüstü tanıtımı
  const d0=await w.evaluate(()=>{goDesk79(1);return {desk:deskOn79(),bk:!$('#bk79').hidden}});
  await w.evaluate(()=>{S.fr108=2;dt80Start()});await W(500);const d1=await w.evaluate(()=>({st:FC80.step(),desk:deskOn79(),dt:S.dt80,el:(FC80.el()||{}).id}));
  await w.mouse.click(1000,500);await W(400);
  const d2=await w.evaluate(()=>{const ic=[...document.querySelectorAll('#dsk79 .dg81 [data-ap79]')].map(e=>e.dataset.ap79),sc=$('#screen').getBoundingClientRect(),f=document.querySelector('#dsk79 .dg81 [data-ap79]').getBoundingClientRect(),t=$('#dsk79 .tr81').getBoundingClientRect(),tb=$('#os79 .tb81').getBoundingClientRect(),sp=$('#fc80 .sp80').getBoundingClientRect(),tr=document.querySelector('#dsk79 [data-ap79="trd"]').getBoundingClientRect();
   return {st:FC80.step(),desk:deskOn79(),ic:ic.join(),tl:f.left-sc.left<60&&f.top-sc.top<60,br:sc.right-t.right<60&&tb.top-t.bottom<30&&t.bottom<=tb.top,tbr:Math.round(tb.height),spot:sp.left<=tr.left&&sp.right>=tr.right}});
  const seen=[];for(let i=0;i<7;i++){seen.push(await w.evaluate(()=>{const e=FC80.el();return e?(e.dataset.ap79||e.id):'?'}));await w.keyboard.press('Enter');await W(250)}
  const tb=await w.evaluate(()=>{const r=document.querySelector('#dsk79 [data-ap79="trd"]').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});await w.mouse.click(tb[0],tb[1]);await W(400);
  const d3=await w.evaluate(()=>({dt:S.dt80,desk:deskOn79(),fc:FC80.on}));
  add('v80 Masaüstü tanıtımı: önce masaüstü kapalı (Trading); v108: başlayınca masaüstü kendiliğinden açılır, ilk söz masaüstünün tamamı; dokununca uygulamalar tek tek (Bobby, Otomasyon yok), sonunda Trading\'e tıklatır',!d0.desk&&!d0.bk&&d1.st===0&&d1.desk&&d1.el==='dsk79'&&d1.dt===1&&d2.st===1&&d2.desk&&d2.spot&&seen.join()==='trd,app,ach,mail,shp,d:dgr,trs'&&d3.dt===2&&!d3.desk&&!d3.fc,JSON.stringify({d0,d1,d2,seen,d3}));
  add('v80 Masaüstü: simgeler sol üstten dizilir (v81: Trading, Uygulamalar, Başarımlar, Posta, Pati Dükkânı, Diğer), çöp kutusu sağ altta görev çubuğunun üstünde',d2.ic==='trd,app,ach,mail,shp,d:dgr'&&d2.tl&&d2.br&&d2.tbr===30,JSON.stringify(d2));
  await w.evaluate(()=>{goDesk79(1);openApp79('dgr')});await W(400);const f0=await w.evaluate(()=>[...document.querySelectorAll('#fw81 .fb81 [data-ap79]')].map(e=>e.dataset.ap79).join());
  await w.evaluate(()=>{document.querySelector('#fw81 [data-ap79="not"]').click()});await W(300);await w.keyboard.type('alis 9 sat 12');await W(700);
  const f1=await w.evaluate(()=>({k:G.app79,v:S.nt80,saved:JSON.parse(localStorage.getItem('trading-idle-save')).nt80,tip:!!document.querySelector('#app79 [data-nx]')}));await w.evaluate(()=>goDesk79(1));const f2=await w.evaluate(()=>deskOn79()&&!G.app79&&G.fd81==='dgr'?'dgr':String(G.app79));
  add('v80 Diğer klasörü: Galeri, Kamera, Not Defteri, Hava Durumu, Defter; Not Defteri yazılır ve kayda geçer (ipucu yok), geri düğmesi klasöre döner',f0==='gal,cam,not,wx,dft'&&f1.k==='not'&&f1.v==='alis 9 sat 12'&&f1.saved==='alis 9 sat 12'&&!f1.tip&&f2==='dgr',JSON.stringify({f0,f1,f2}));
  await w.evaluate(()=>{goDesk79(1);const b=$('#catsay66');if(b)b.textContent=''});const cw=await w.evaluate(()=>{const r=$('#catw').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.6]});await w.mouse.click(cw[0],cw[1]);await W(300);const t1=await w.evaluate(()=>$('#catsay66').textContent);await W(700);await w.mouse.click(cw[0],cw[1]);await W(300);const t2=await w.evaluate(()=>$('#catsay66').textContent);
  add('v80 İpuçları: kediye dokununca kedi sırayla ipucu söyler',!!t1&&!!t2&&t1!==t2,JSON.stringify({t1,t2}));
  // ikram kapağı
  await w.evaluate(()=>{S.pr=1;S.food=1;S.op79=-1;op79Open()});await W(700);await w.keyboard.press('Escape');await w.mouse.click(60,60);await W(200);
  const o1=await w.evaluate(()=>({on:!!$('#op79'),v80:$('#op79').classList.contains('v80'),x:!!$('#op79 .ox79'),b:$('#op79 .oh79 b').textContent,s:$('#op79 .oh79 span').textContent,bg:getComputedStyle($('#op79')).backgroundColor,op:getComputedStyle($('#op79 .oh79')).opacity}));
  await w.keyboard.press('Enter');await w.keyboard.press('Enter');await W(900);const o2=await w.evaluate(()=>({on:!!$('#op79'),op:S.op79}));
  add('v80 İkram kapağı: her yer koyu, hareket adıyla söylenir ve tarif edilir; Esc ve dışarı tıklama kapatmaz, kapatma düğmesi yok; açınca kapanır',o1.on&&o1.v80&&!o1.x&&/Kapağı yukarı çek|Pull the lid up/.test(o1.b)&&o1.s.length>15&&/0\.88\)/.test(o1.bg)&&o1.op==='1'&&!o2.on&&o2.op===1,JSON.stringify({o1,o2}));
  const pdk=await w.evaluate(()=>{S.pr=1;S.patiT=50;S.cos.shop=1;applyCos();const d=$('#pdukkan');return d?getComputedStyle(d).display:'none'});
  add('v80 masada Pati Dükkânı düğmesi yok (prestijden sonra da)',pdk==='none',pdk);
  add('v80 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3y-2) final: oda aşaması (altın paket, hayvanlar) %40'a kadar, sonra harita; haritada tıklamadan besleme; eski kayıt göçü
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui();endGame()});await W(3500);
  for(let i=0;i<10;i++){await w.mouse.move(600+i*40,500);await W(80)}
  const r0=await w.evaluate(()=>({sk:SK78.on,tot:window.__fin&&window.__fin.TOTC,dep:window.__fin&&window.__fin.dep}));
  await w.evaluate(()=>{window.__finGo=1});await w.waitForFunction(()=>SK78.on,null,{timeout:6000}).catch(()=>{});await W(300);const r1=await w.evaluate(()=>({sk:SK78.on,st:window.fn81&&fn81.stage}));   /* v83: pencereden çıkış ~2,4 sn */
  await W(3000);for(let i=0;i<100;i++){await w.mouse.move(560+(i%20)*24,470+(i%5)*12);await W(100)}
  const r2=await w.evaluate(()=>({fa:fn81.fedA,st:fn81.stage}));
  await w.evaluate(()=>fn81.go(2));await W(4000);for(let i=0;i<30;i++){await w.mouse.move(500+(i%15)*40,300+(i%6)*40);await W(100)}const r3=await w.evaluate(()=>({n:fn81.minis}));
  add('v80 Final: önce odada altın paketten mama dökülür (%40\'a kadar sürer), sonra harita; haritada tıklamadan imleçle hayvanlar doyar; uzak aşamalarda da hayvanlar gelir',!r0.sk&&r0.tot>0&&r0.dep>0&&r1.sk===1&&r1.st===1&&r2.fa>=1&&r3.n>=3,JSON.stringify({r0,r1,r2,r3}));
  add('v80 final sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 if(SH()){const w=await open(b,{q:'?nomenu'});
  await w.evaluate(()=>{S.fix=1;S.cv79=1;S.an[0]=3;ds79().intro=1;const j=JSON.parse(JSON.stringify(S,(k,v)=>typeof v==='bigint'?v+'n':v));delete j.wi80;delete j.dt80;delete j.nt80;localStorage.setItem('trading-idle-save',JSON.stringify(j))});
  await w.reload();await w.waitForTimeout(1200);
  const m=await w.evaluate(()=>({wi:S.wi80,dt:S.dt80,nt:typeof S.nt80,png:getComputedStyle($('#png79')).display}));
  add('v80 göç: eski kayıtta Wi-Fi tanıtımı ve masaüstü tanıtımı görülmüş sayılır, ping görünür, not boş',m.wi===1&&m.dt===2&&m.nt==='string'&&m.png!=='none',JSON.stringify(m));await w.context().close()}
 // 3z-a) v81a: final odasında kedi/Bobby odadaki boyda, poster + raf aşağıda (para panelinden ayrı), masaüstü tanıtımı Oto-tur açıkken de gelir, kedi balonu sol üstte siyah/sarı
 if(SH())for(const [vn,ctx] of [['1600',{viewport:{width:1600,height:900}}],['844',{viewport:{width:844,height:390},isMobile:true,hasTouch:true}]]){const w=await open(b,{q:'?nomenu',ctx});
  const g=await w.evaluate(()=>{S.fix=0;S.cat66=0;S.shop67=0;ui();const r=e=>e.getBoundingClientRect();const ps=[...document.querySelectorAll('#room .a')].find(e=>e.querySelector('svg'));const c=$('#cashp');const cb=Math.max(r(c).bottom,...[...c.querySelectorAll('*')].map(k=>r(k).bottom));return {gap:ps?Math.round(r(ps).top-cb):-999}});
  await w.evaluate(()=>{S.fix=1;ui();catSay66('Masaüstümüz hazır, sol üstteki oka bas.')});await w.waitForTimeout(400);
  const cb=await w.evaluate(()=>{const a=$('#catsay66').getBoundingClientRect(),c=$('#catw').getBoundingClientRect(),cs=getComputedStyle($('#catsay66')),h=$('#catsay66 .h83'),ax=c.left+c.width/2,ay=c.top+c.height*.06;return {bg:cs.backgroundColor,col:h&&getComputedStyle(h).color,tl:a.bottom<=ay&&ay-a.bottom<40&&(ax>=a.left&&ax<=a.right||a.right>=innerWidth-12),in:a.left>=0&&a.top>=0}});
  add('v81 poster + raf para panelinin altında kalır ('+vn+'), kedi balonu (v83) oyun başı balonu gibi kedinin başının üstünde, lacivert zemin altın başlık',g.gap>=6&&cb.bg==='rgba(11, 16, 36, 0.97)'&&cb.col==='rgb(255, 182, 39)'&&cb.tl&&cb.in,JSON.stringify({g,cb}));await w.context().close()}
 if(SH()){let w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.introDone=1;S.cat66=1;S.shop67=1;S.shopOn=1;S.cv79=1;S.wi80=1;S.vt66=1;S.in76=1;S.dt80=0;S.cash=D(500);S.auto=1;S.autoOn=1;S.fr108=2;save()});
  await w.goto(w.url().replace('?nomenu',''));await W(1500);await w.evaluate(()=>{try{menuHide()}catch(e){}});await W(600);await w.evaluate(()=>{SIL.steps.length=0;silNext()});
  const t0=Date.now();let r=null;while(Date.now()-t0<25000){await W(400);r=await w.evaluate(()=>{if(SIL.cur&&!FC80.on){SIL.steps.length=0;silNext()}return {fc:FC80.on,dt:S.dt80,st:G.st}});if(r.fc||r.dt>=1)break}
  const tx=await w.evaluate(()=>{const e=$('#fc80 .tx80');if(!e)return null;const cs=getComputedStyle(e),h=e.querySelector('.h83');return cs.backgroundColor+'|'+(h?getComputedStyle(h).color:'')});
  add('v81 masaüstü tanıtımı 2. tur bittikten sonra (v108) Oto-tur açıkken de başlar (Oto-tur bekletilir); odak balonu oyun başı balonu (lacivert, altın başlık)',(r.fc||r.dt>=1)&&tx==='rgba(11, 16, 36, 0.97)|rgb(255, 182, 39)',JSON.stringify({r,tx,s:Math.round((Date.now()-t0)/100)/10}));
  add('v81a sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});
  await w.evaluate(()=>{S.fix=1;S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui()});await w.waitForTimeout(300);
  const cw=await w.evaluate(()=>$('#catw').getBoundingClientRect().width);await w.evaluate(()=>endGame());await w.waitForTimeout(3500);
  const pk=await w.evaluate(()=>window.__fin&&window.__fin.PK);
  add('v81 final odasında kedi ve Bobby odadaki boyunda çizilir',pk>0&&Math.abs(pk*64-cw)<cw*.12,JSON.stringify({pk,cw}));await w.context().close()}
 // 3z-b) v81b masaüstü: sürükle (boş hücre, yer değiştirme, klasöre, klasörden dışarı), kutu seçimi, sağ tık menüsü (yeni klasör, ad), çöp (şaka, Uygulamalar silinmez,
 //       Trading silinince odakla geri yükleme), mağaza indirme süresi + kademe 8, yeni çerçevesi + rozet, görev çubuğu, bildirim kutusu, kayıt + göç, dükkân ekranda, telefon 3 satır
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.dt80=2;S.wi80=1;ds79().intro=1;S.cash=D(500);ui();goDesk79(0)});await W(400);
  const ctr=sel=>w.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},sel);const o=await w.evaluate(()=>{const r=$('#os79').getBoundingClientRect();return [r.left,r.top]});
  const drag=async(a,b2)=>{await w.mouse.move(a[0],a[1]);await w.mouse.down();await w.mouse.move(a[0]+20,a[1]+8,{steps:3});await w.mouse.move(b2[0],b2[1],{steps:8});await w.mouse.up();await W(200)};
  const it=k=>w.evaluate(k=>JSON.stringify(item81(k)),k);
  await drag(await ctr('#dsk79 [data-it81="mail"]'),[o[0]+16+3*104+50,o[1]+16+2*96+40]);const g1=await it('mail');
  await drag(await ctr('#dsk79 [data-it81="ach"]'),await ctr('#dsk79 [data-it81="trd"]'));const g2=await w.evaluate(()=>[item81('ach').x,item81('ach').y,item81('trd').x,item81('trd').y].join());
  await w.evaluate(()=>openApp79('d:dgr'));await W(200);await drag(await ctr('#fw81 [data-it81="wx"]'),[o[0]+16+6*104+50,o[1]+16+4*96+40]);const g3=await it('wx');
  await w.evaluate(()=>{G.fd81=null;rd81(1)});await drag(await ctr('#dsk79 [data-it81="mail"]'),await ctr('#dsk79 [data-it81="d:dgr"]'));const g4=await it('mail');
  await w.mouse.move(o[0]+560,o[1]+300);await w.mouse.down();await w.mouse.move(o[0]+800,o[1]+560,{steps:8});await w.mouse.up();await W(100);const g5=await w.evaluate(()=>[...G.sel81].join());
  await w.mouse.click(o[0]+500,o[1]+300,{button:'right'});await W(150);const cmi=await w.evaluate(()=>[...document.querySelectorAll('#os79 .cm81 [data-cm81]')].map(b=>b.dataset.cm81).join());
  await w.click('#os79 .cm81 [data-cm81="new"]');await W(150);await w.keyboard.type('Oyunlarım');await w.keyboard.press('Enter');await W(150);
  const g6=await w.evaluate(()=>{const f=S.dk81.it.find(i=>i.k.startsWith('d:')&&i.k!=='d:dgr');return f?f.ad:null});
  const tc=await ctr('#dsk79 [data-it81="trd"]');await w.mouse.click(tc[0],tc[1],{button:'right'});await W(100);const cmi2=await w.evaluate(()=>[...document.querySelectorAll('#os79 .cm81 [data-cm81]')].map(b=>b.dataset.cm81).join());
  await w.click('#os79 .cm81 [data-cm81="ren"]');await w.keyboard.press('Control+A');await w.keyboard.type('Borsa ve daha uzun bir ad');await w.keyboard.press('Enter');await W(150);
  const g7=await w.evaluate(()=>item81('trd').ad);await w.evaluate(()=>openApp79('trd'));await W(100);
  add('v81 masaüstü sürükle-bırak: boş hücreye oturur, dolu hücrede yer değiştirir, klasörden dışarı ve klasör simgesine bırakılır; kutu seçimi; sağ tık menüsü (yeni klasör + ad, simgede Aç/Yeniden adlandır/Sil); ad en çok 16 harf',
   /"x":3,"y":2/.test(g1)&&g2==='0,0,0,2'&&/"x":6,"y":4,"in":null/.test(g3)&&/"in":"dgr"/.test(g4)&&g5==='wx'&&cmi==='new,arr'&&g6==='Oyunlarım'&&cmi2==='open,ren,del'&&g7==='Borsa ve daha uz',JSON.stringify({g1,g2,g3,g4,g5,cmi,g6,cmi2,g7}));
  await w.evaluate(()=>goDesk79(0));await W(200);
  const jk=await w.evaluate(()=>{const t=[];for(let i=0;i<30;i++){$('#dsk79 .tr81').click();t.push($('#catsay66').textContent)}return {n:new Set(t).size,rep:t.some((x,i)=>i&&x===t[i-1]),win:!!appOn79()}});
  await drag(await ctr('#dsk79 [data-it81="app"]'),await ctr('#dsk79 .tr81'));const ap=await w.evaluate(()=>({has:!!item81('app'),say:$('#catsay66').textContent}));
  await drag(await ctr('#dsk79 [data-it81="trd"]'),await ctr('#dsk79 .tr81'));await W(200);await w.click('#os79 .dc82 [data-dc82="y"]');await W(900);const t1=await w.evaluate(()=>({has:has81('trd'),fc:FC80.on,st:FC80.step(),del:S.dk81.del.join()}));
  const blk=await w.evaluate(()=>{const g=G.st;G.uin79=1;start();G.uin79=0;return G.st===g});
  await w.click('#dsk79 [data-it81="app"]');await W(300);const t2=await w.evaluate(()=>FC80.step());await w.click('#app79 [data-dl81="trd"]');await W(300);const t3=await w.evaluate(()=>FC80.step());await W(1700);
  const t4=await w.evaluate(()=>({st:FC80.step(),desk:deskOn79(),has:has81('trd'),nw:document.querySelector('#dsk79 [data-it81="trd"]').classList.contains('nw81')}));await w.click('#dsk79 [data-it81="trd"]');await W(300);
  const t5=await w.evaluate(()=>({fc:FC80.on,desk:deskOn79(),app:appOn79(),tg:S.dk81.tg}));
  add('v81 çöp: tıklayınca pencere açılmaz, 4 şaka sırayla tekrar etmez; Uygulamalar silinmez (kedi uyarır); Trading silinince tur başlamaz, kedi odakla Uygulamalar → İndir (1,5 sn) → yeni Trading simgesi → Trading',
   jk.n===4&&!jk.rep&&!jk.win&&ap.has&&/silersen/.test(ap.say)&&!t1.has&&t1.fc&&t1.st===0&&blk&&t2===1&&t3===2&&t4.st===3&&t4.desk&&t4.has&&t4.nw&&!t5.fc&&!t5.desk&&!t5.app&&t5.tg===0,JSON.stringify({jk,ap,t1,blk,t2,t3,t4,t5}));
  // mağaza: Not Defteri sil → indir (v108: süre pinge bağlı, 4 ms 1,5 sn … 200 ms 5,5 sn; her pingde iner), indirirken yarı saydam simge + çubuk, bitince bildirim + sarı çerçeve, açınca kalkar
  await w.evaluate(()=>{goDesk79(0);del81(['not'])});const d0=await w.evaluate(()=>({has:has81('not'),del:S.dk81.del.includes('not')}));
  const d8=await w.evaluate(()=>{const a=S.an.slice();S.an=COINS.map(()=>0);G.ci=0;openApp79('app');const b=document.querySelector('#app79 [data-dl81="not"]');b.click();const r={dl:!!DL81.not,dur:DL81.not&&DL81.not.dur};delete DL81.not;del81(['not']);S.an=a;G.ci=0;APX79.app.r();return r});
  const d1=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const tt=S.an.slice();S.an=COINS.map(()=>8);const t0=performance.now();document.querySelector('#app79 [data-dl81="not"]').click();goDesk79(1);await W(300);const ic=document.querySelector('#dsk79 [data-it81="not"]');const mid={dl:ic&&ic.classList.contains('dl81'),bar:!!(ic&&ic.querySelector('.pb81'))};
   while(DL81.not&&performance.now()-t0<5000)await W(50);const dur=performance.now()-t0;await W(250);const nt=$('#os79 .nt81');const ic2=document.querySelector('#dsk79 [data-it81="not"]');
   S.an=tt;const r={mid,dur:Math.round(dur),nt:nt?nt.textContent:'',nw:ic2.classList.contains('nw81')};openApp79('not');goDesk79(1);r.nw2=document.querySelector('#dsk79 [data-it81="not"]').classList.contains('nw81');return r});
  const nb=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.ml79={};S.dk81.nb={};goDesk79(0);rd81(1);const b0=!!document.querySelector('#dsk79 [data-it81="mail"] .bd79,#fw81 [data-it81="mail"] .bd79')||badge81('mail');openApp79('mail');goDesk79(1);rd81(1);return {b0,b1:badge81('mail')}});
  add('v81 Uygulamalar: silinen uygulama "İndir" ile döner; ping 100 iken ~3,5 sn, ping 4 iken ~1,5 sn, indirirken simge yarı saydam + çubuk; bitince bildirim kutusu + sarı çerçeve, açınca kalkar; rozet uygulama açılınca söner',
   !d0.has&&d0.del&&d8.dl&&d8.dur>3300&&d8.dur<=3600&&d1.mid.dl&&d1.mid.bar&&d1.dur>1300&&d1.dur<2300&&/indirildi/.test(d1.nt)&&d1.nw&&!d1.nw2&&nb.b0&&!nb.b1,JSON.stringify({d0,d8,d1,nb}));
  const tb=await w.evaluate(()=>{goDesk79(0);tb81();const t=$('#os79 .tb81'),r=t.getBoundingClientRect(),s=$('#screen').getBoundingClientRect(),a=t.querySelector('b').textContent;openApp79('wx');tb81();const a2=t.querySelector('b').textContent;closeApp79();$('#dsk79').hidden=true;tb81();
   return {h:Math.round(r.height),bot:Math.round(s.bottom-r.bottom),a,a2,ck:/^\d\d:\d\d$/.test(t.querySelector('.tc81').textContent),bg:getComputedStyle(t).backgroundColor,hid:t.hidden}});
  const nt=await w.evaluate(()=>{document.querySelectorAll('#os79 .nt81').forEach(e=>e.remove());$('#dsk79').hidden=true;nt81('mail','x');const a=!!$('#os79 .nt81');goDesk79(0);nt81('mail','Yeni mektup');const n=$('#os79 .nt81'),r=n.getBoundingClientRect(),s=$('#screen').getBoundingClientRect();return {tr:!a,top:s.bottom-r.bottom<90,right:s.right-r.right<40}});
  add('v81 görev çubuğu: ekranın altında 30 px, lacivert (gümüş değil), solda açık uygulama adı (masaüstünde "Masaüstü"), sağda saat; Trading\'de yok; bildirim kutusu sağ altta (v107), Trading açıkken çıkmaz',
   tb.h===30&&tb.bot<24&&tb.a==='Masaüstü'&&tb.a2==='Hava Durumu'&&tb.ck&&tb.bg==='rgb(29, 42, 92)'&&tb.hid&&nt.tr&&nt.top&&nt.right,JSON.stringify({tb,nt}));
  const sh=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.cos.shop=1;goDesk79(0);openApp79('shp');await W(400);const a=$('#ptree').getBoundingClientRect(),s=$('#screen').getBoundingClientRect();const r={on:$('#ptree').classList.contains('in81'),out:Math.max(s.left-a.left,a.right-s.right,s.top-a.top,a.bottom-s.bottom),cats:!!document.querySelector('#ptree .ps-cats')};closeTree();await W(100);r.back=deskOn79()&&!$('#ptree').classList.contains('in81');return r});
  add('v81 Pati Dükkânı masaüstünden açılınca monitör ekranının içinde (dışarı 0 px), kategoriler solda; kapatınca masaüstü',sh.on&&sh.out<=0.5&&sh.cats&&sh.back,JSON.stringify(sh));
  // kayıt: yenilemede düzen korunur; Trading ile açılır
  await w.evaluate(()=>{goDesk79(0);save()});await w.reload();await W(1300);
  const rl=await w.evaluate(()=>({wx:JSON.stringify(item81('wx')),f:!!S.dk81.it.find(i=>i.ad==='Oyunlarım'),desk:deskOn79(),app:appOn79()}));
  add('v81 kayıt: masaüstü düzeni (S.dk81) yenilemede korunur; sayfa her zaman Trading ile açılır',/"x":6,"y":4/.test(rl.wx)&&rl.f&&!rl.desk&&!rl.app,JSON.stringify(rl));
  add('v81b sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3z-b2) ekran koruyucu + otomatik kapanma, ayar, gizli klasör, Bobby Bankası kurulum odağı (gerçek açılış: ?nomenu yok)
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.introDone=1;S.cat66=1;S.shop67=1;S.shopOn=1;S.cv79=1;S.wi80=1;S.vt66=1;S.in76=1;S.dt80=2;ds79().intro=1;S.cash=D(500);save()});
  await w.goto(w.url().replace('?nomenu',''));await W(1500);await w.evaluate(()=>{try{menuHide()}catch(e){}SIL.steps.length=0;silNext()});await W(400);
  const s0=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));G.li81=performance.now()-30000;await W(700);const a=!!$('#ss81');G.li81=performance.now()-61000;await W(700);const b=!!$('#ss81');
   G.st='active';await W(700);const c=!!$('#ss81');G.st='ready';G.li81=performance.now()-61000;await W(700);return {a,b,c,d:!!$('#ss81')}});
  await w.mouse.click(800,400);await W(150);const s1=await w.evaluate(()=>({ss:!!$('#ss81'),pw:PW79()}));
  const s2=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));G.li81=performance.now()-61000;await W(700);G.ssT81=performance.now()-121000;await W(700);return {pw:PW79(),off:!$('#off79').hidden,ss:!!$('#ss81')}});
  await w.evaluate(()=>{pwTog79()});await W(1800);
  const s3=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.set.ss81=0;G.li81=performance.now()-61000;await W(700);const a=!!$('#ss81');S.set.ss81=1;G.mod='s';renderMod();await W(200);const b=document.querySelector('#mb [data-set="ss81"]');G.mod=null;renderMod();return {a,set:!!b}});
  add('v81 ekran koruyucu: 60 sn girdi yoksa başlar (tur sürerken başlamaz), dokununca kalkar; 120 sn sürerse bilgisayar kapanır; ayardan kapatılır',!s0.a&&s0.b&&!s0.c&&s0.d&&!s1.ss&&s1.pw&&!s2.pw&&s2.off&&!s2.ss&&!s3.a&&s3.set,JSON.stringify({s0,s1,s2,s3}));
  await w.evaluate(()=>{S.rob=1;ui()});await W(200);
  const sq=async seq=>{for(const s of seq){if(s==='r')await w.evaluate(()=>lampToggle69());else await w.evaluate(s=>$(s).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})),s);await W(120)}};
  await w.evaluate(()=>{FC80.end&&FC80.end(true)});await sq(['#catw','#dogc','#catw','r']);const q0=await w.evaluate(()=>!!S.dk81.sec);
  await sq(['#catw','#dogc','#catw','#dogc','r']);await W(400);const q1=await w.evaluate(()=>({sec:S.dk81.sec,it:!!item81('sec'),say:$('#catsay66').textContent}));
  add('v81 gizli klasör: 8 sn içinde kedi → Bobby → kedi → Bobby → lamba ipi; yanlış sıra açmaz; kedi "Sırrımı buldun", masaüstünde Kedinin Sırları',!q0&&q1.sec===1&&q1.it&&/Sırrımı buldun/.test(q1.say),JSON.stringify({q0,q1}));
  // Bobby Bankası: Bobby alınınca kedi odakla yükletir
  await w.evaluate(()=>{FC80.end&&FC80.end(true);closeApp79();$('#dsk79').hidden=true;bk79();S.dk81.got={};S.dk81.it=S.dk81.it.filter(i=>i.k!=='bnk');G.ik81=null});
  let k0=null;for(let i=0;i<20;i++){await W(300);k0=await w.evaluate(()=>({fc:FC80.on,st:FC80.step&&FC80.step(),ik:G.ik81}));if(k0.fc)break}
  const clk=async sel=>{const c=await w.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]},sel);if(c)await w.mouse.click(c[0],c[1]);await W(350)};
  await clk('#bk79');const k1=await w.evaluate(()=>FC80.step());await clk('#dsk79 [data-it81="app"]');const k2=await w.evaluate(()=>FC80.step());await clk('#app79 [data-dl81="bnk"]');await W(1800);
  const k3=await w.evaluate(()=>({st:FC80.step(),desk:deskOn79(),has:has81('bnk')}));await clk('#dsk79 [data-it81="bnk"]');const k4=await w.evaluate(()=>({fc:FC80.on,app:appOn79(),got:S.dk81.got.bnk}));
  add('v81 Bobby alınınca kedi odakla bankayı yükletir: geri düğmesi → Uygulamalar → İndir (1,5 sn) → yeni simge → Bobby Bankası açılır',k0.fc&&k0.ik==='bnk'&&k1===1&&k2===2&&k3.st===4&&k3.desk&&k3.has&&!k4.fc&&k4.app==='bnk'&&k4.got===1,JSON.stringify({k0,k1,k2,k3,k4}));
  add('v81b-2 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3z-b3) göç + telefon
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr'});
  await w.evaluate(()=>{S.fix=1;S.dt80=2;S.rob=1;ds79().intro=1;ds79().apps={trd:1,ach:1};const j=JSON.parse(JSON.stringify(S,(k,v)=>typeof v==='bigint'?v+'n':v));delete j.dk81;localStorage.setItem('trading-idle-save',JSON.stringify(j));const si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='trading-idle-save')return;return si.call(this,k,v)}});
  await w.reload();await w.waitForTimeout(1200);
  const m=await w.evaluate(()=>{const D=S.dk81;return {top:D.it.filter(i=>!i.in).map(i=>i.k).join(),dgr:D.it.filter(i=>i.in==='dgr').map(i=>i.k).join(),seen:D.seen.join(),got:!!D.got.bnk,oto:!!item81('oto'),raw:(RAW0||'').length,rdk:/"dk81"/.test(RAW0||''),rob:S.rob,ap:JSON.stringify(ds79().apps)}});m.err=w.errs.slice(0,2).join('|');
  add('v81 göç: eski kayıtta masaüstü v80 düzeninden kurulur (Diğer\'in içi korunur), açılmış Bobby\'nin bankası yüklü, açılmış uygulamalar "yeni" sayılmaz',m.top==='trd,app,bnk,ach,mail,shp,d:dgr'&&m.dgr==='gal,cam,not,wx,dft'&&/ach/.test(m.seen)&&m.got&&!m.oto,JSON.stringify(m));await w.context().close()}
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:844,height:390},isMobile:true,hasTouch:true}});
  const t=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.fix=1;S.dt80=2;ds79().intro=1;goDesk79(0);await W(300);const g=gm81(),s=$('#screen').getBoundingClientRect();const bad=[...document.querySelectorAll('#dsk79 .ic81,#dsk79 .tr81,#os79 .tb81')].filter(e=>{const r=e.getBoundingClientRect();return r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1}).length;
   const tb=$('#os79 .tb81').getBoundingClientRect().height;return {rows:g.rows,bad,tb:Math.round(tb)}});
  add('v81 telefonda masaüstü 3 satır, simgeler ve görev çubuğu ekranın içinde',t.rows===3&&t.bad===0&&t.tb>=20&&t.tb<=30,JSON.stringify(t));
  add('v81b telefon sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3z-c) v81c galeri (8 duvar kâğıdı, arka plan, sil, masaüstüne sürükle, fotoğraf dosyası), kamera (kutucuk, 2×, çekim, sıfırla), Oyunlar sekmesi, 4 mini oyun (aç, 5 sn oyna, rekor), telefonda kart ≥44
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.dt80=2;S.wi80=1;ds79().intro=1;S.cash=D(500);ui();localStorage.setItem('trading-idle-foto','[]');goDesk79(0)});await W(400);
  const d0=await w.evaluate(()=>{const dk=$('#dsk79');return {w:dk81().wall,bg:/data:image\/png/.test(dk.style.backgroundImage)}});
  await w.evaluate(()=>openApp79('gal'));await W(250);await w.click('#app79 [data-wf81]');await W(250);
  const wp=await w.evaluate(()=>({n:document.querySelectorAll('#app79 [data-wp81]').length,lk:[...document.querySelectorAll('#app79 [data-wp81].lk81')].map(b=>b.dataset.wp81).join(),cu:(()=>{const e=document.querySelector('#app79 .cu81');return e?e.dataset.wp81:null})()}));
  await w.click('#app79 [data-wp81="4"]');await W(150);await w.click('#app79 [data-pm81="wall"]');await W(150);const bg1=await w.evaluate(()=>[dk81().wall,$('#dsk79').style.backgroundImage.length>1000].join());
  add('v81c galeri: Masaüstü Fotoğrafları 8 hazır duvar kâğıdı (Altın mama final öncesi kilitli; v83 varsayılan ilk hali düz lacivert), arka plan yapılır',!d0.bg&&!d0.w&&wp.n===8&&wp.lk==='6'&&wp.cu===null&&bg1==='w4,true',JSON.stringify([d0,wp,bg1]));
  await w.click('#app79 [data-gb81]');await W(150);
  await w.evaluate(()=>goDesk79(0));await W(100);await w.evaluate(()=>openApp79('cam'));await W(400);
  const cr=await w.evaluate(()=>{const r=$('#app79 .cv79 canvas').getBoundingClientRect();return [r.left,r.top,r.width,r.height]});
  await w.mouse.click(cr[0]+cr[2]*.8,cr[1]+cr[3]*.75);await W(80);await w.mouse.move(cr[0]+cr[2]*.8,cr[1]+cr[3]*.75);for(let i=0;i<5;i++){await w.mouse.wheel(0,-100);await W(40)}await W(700);
  const cm=await w.evaluate(()=>({b:G.cb81,z:+G.cz79.toFixed(2),tx:+G.tx81.toFixed(2),t:$('#app79 .zv81').textContent}));await w.click('#app79 [data-sh]');await W(200);const nf=await w.evaluate(()=>fotos79().length);
  await w.click('#app79 [data-rz81]');await W(600);const rz=await w.evaluate(()=>[G.cb81,+G.cz79.toFixed(2)].join());
  add('v81c kamera: dokununca sarı kutucuk, tekerle kutucuğa 2× yakınlaştırma, çekim galeriye, Sıfırla 1×',cm.b===1&&cm.z>=1.9&&cm.z<=2.1&&Math.abs(cm.tx-.8)<.03&&cm.t==='2,0×'&&nf===1&&rz==='0,1',JSON.stringify([cm,nf,rz]));
  await w.evaluate(()=>{goDesk79(0);openApp79('gal')});await W(250);const t=await w.evaluate(()=>String(fotos79()[0].t));
  await w.click('#app79 [data-gf="0"]');await W(150);const pmi=await w.evaluate(()=>[...document.querySelectorAll('#app79 .pm81 [data-pm81]')].map(b=>b.dataset.pm81).join());
  await w.click('#app79 [data-pm81="wall"]');await W(150);const pw=await w.evaluate(()=>dk81().wall);
  await w.evaluate(()=>{G.fd81=null});const tr=await w.evaluate(()=>{const r=$('#app79 [data-gf="0"]').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});const o=await w.evaluate(()=>{const r=$('#os79').getBoundingClientRect();return [r.left,r.top]});
  await w.mouse.move(tr[0],tr[1]);await w.mouse.down();await w.mouse.move(tr[0]+30,tr[1]+10,{steps:3});const pk=await w.evaluate(()=>$('#app79').classList.contains('pk81')&&!$('#dsk79').hidden);
  await w.mouse.move(o[0]+16+5*104+50,o[1]+16+3*96+40,{steps:8});await w.mouse.up();await W(200);const fi=await w.evaluate(t=>{const i=item81('f:p'+t);return i?[i.x,i.y,i.in].join():'yok'},t);
  add('v81c galeri: fotoğrafa dokununca menü (aç, arka plan, masaüstüne, sil), arka plan fotoğraf olur, sürükleyince pencere saydamlaşır ve masaüstüne dosya simgesi düşer',pmi==='open,wall,desk,del'&&pw==='p:'+t&&pk&&fi==='5,3,',JSON.stringify([pmi,pw,pk,fi]));
  await w.evaluate(()=>{goDesk79(0);G.fd81=null;rd81(1)});await W(200);await w.click(`#dsk79 [data-it81="f:p${t}"]`);await W(250);const pv=await w.evaluate(()=>!!$('#pv81 img')&&!appOn79());await w.keyboard.press('Escape');await W(100);
  await w.evaluate(()=>openApp79('gal'));await W(250);await w.click('#app79 [data-gf="0"]');await W(120);await w.click('#app79 [data-pm81="del"]');await W(120);const cf=await w.evaluate(()=>$('#app79 .cf81 p').textContent);
  await w.click('#app79 [data-cf81="n"]');await W(100);const n1=await w.evaluate(()=>fotos79().length);await w.click('#app79 [data-gf="0"]');await W(120);await w.click('#app79 [data-pm81="del"]');await W(120);await w.click('#app79 [data-cf81="y"]');await W(200);
  const dl=await w.evaluate(t=>({n:fotos79().length,w:dk81().wall,it:!!item81('f:p'+t)}),t);
  add('v81c fotoğraf dosyası açılınca görüntüleyici; silme onay ister (Vazgeç korur), silinince arka plan varsayılana döner, masaüstündeki dosya gider',pv&&cf==='Bu fotoğraf silinsin mi?'&&n1===1&&dl.n===0&&dl.w===''&&!dl.it,JSON.stringify([pv,cf,n1,dl]));
  await w.evaluate(()=>{S.an=COINS.map(()=>8);goDesk79(0);openApp79('app')});await W(300);
  const rows=await w.evaluate(()=>['mgr','mgk','mgy','mgl'].map(k=>document.querySelector('#app79 .ca103[data-ar81="'+k+'"]')).map(r=>r.dataset.ar81+':'+!!r.querySelector('canvas')+':'+!!r.querySelector('[data-dl81]')).join()+'|'+document.querySelectorAll('#app79 [data-at81]').length);
  for(const k of ['mgr','mgk','mgy','mgl']){await w.click(`#app79 [data-dl81="${k}"]`);await W(60)}await W(1900);const ins=await w.evaluate(()=>[dk81().inst.join(),['mgr','mgk','mgy','mgl'].every(k=>document.querySelector(`#dsk79 .ic81.nw81[data-it81="${k}"]`))].join('|'));
  add('v81c/v103 Uygulamalar tek raf (sekme yok): 4 oyun (kapak, İndir), indirilince masaüstünde yeni çerçeveli',rows==='mgr:true:true,mgk:true:true,mgy:true:true,mgl:true:true|0'&&ins==='mgr,mgk,mgy,mgl|true',rows+' '+ins);
  const res=[];for(const k of ['mgr','mgk','mgy','mgl']){await w.evaluate(k=>{goDesk79(0);openApp79(k)},k);await W(300);const how=await w.evaluate(()=>!!$('#app79 .mo81 .mw81'));await w.click('#app79 .mo81 .mbp81');await W(200);
   const r=await w.evaluate(()=>{const q=$('#app79 .mc81 canvas').getBoundingClientRect();return [q.left,q.top,q.width,q.height]});
   for(let i=0;i<8;i++){const x=r[0]+r[2]*(.25+.5*((i*37)%10)/10),y=r[1]+r[3]*(.35+.5*((i*53)%10)/10);if(k==='mgr'||k==='mgl')await w.mouse.move(x,y,{steps:3});else await w.mouse.click(x,y);await W(320)}
   const s=await w.evaluate(()=>{const g=G.mg81;return {st:g.st,t:+g.t.toFixed(1)}});await w.evaluate(()=>goDesk79(0));await W(150);const pz=await w.evaluate(k=>G.mgo81[k].st,k);
   await w.evaluate(k=>openApp79(k),k);await W(250);const ov=await w.evaluate(()=>G.mg81.ov);await w.click('#app79 .mo81 [data-mo81="res"]');await W(150);
   await w.evaluate(()=>{const g=G.mg81;g.score=Math.max(g.score,12);mgOver81(g)});await W(250);const ov2=await w.evaluate(()=>[G.mg81.ov,!!$('#app79 .st81'),!!$('#app79 [data-mo81="new"]')].join());
   res.push([k,how,s.st,s.t>=2,pz,ov,ov2].join(':'))}
  const rec=await w.evaluate(()=>['mgr','mgk','mgy','mgl'].map(k=>{const R=S.mg81[k];return R.best>=12&&R.n===1&&R.h===1}).join());
  add('v81c 4 oyun: ilk açılışta "Nasıl oynanır", oynanır, pencere kapanınca duraklar (Devam), bitişte "Yeni rekor!" + Tekrar, rekor S.mg81\'e yazılır',res.every(x=>/:true:(play|over):true:pause:pause:over,true,true$/.test(x))&&rec==='true,true,true,true',res.join(' ')+' '+rec);
  const keep=await w.evaluate(()=>KEEP79.includes('mg81')&&KEEP79.includes('dk81'));const money=await w.evaluate(()=>S.cash===D(500)?'ok':String(S.cash));
  add('v81c oyunlar ekonomiye dokunmaz (bakiye aynı), rekorlar koşular arası korunur',money==='ok'&&keep,money);
  add('v81c sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:844,height:390},isMobile:true,hasTouch:true}});
  const t=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.fix=1;S.dt80=2;ds79().intro=1;const D=dk81();D.it.push({k:'mgy',x:-1,y:-1,in:null});goDesk79(0);await W(200);openApp79('mgy');await W(300);
   const g=G.mg81;mgNew81(g);g.lv=3;MG81.mgy.level(g);g.ban=0;await W(200);const r=$('#app79 .mc81 canvas').getBoundingClientRect(),s=$('#screen').getBoundingClientRect();
   return {card:+(r.width/320*45).toFixed(1),inside:r.left>=s.left-1&&r.right<=s.right+1&&r.top>=s.top-1&&r.bottom<=s.bottom+1,n:g.cards.length}});
  add('v81c telefonda Yumak 6×4: kart ≥ 44 px, oyun ekranın içinde',t.card>=44&&t.inside&&t.n===24,JSON.stringify(t));
  add('v81c telefon sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3z-d) v81d Bilgisayar süsleri (LED setleri, puanla, özel renk, bağlayıcı 5 mod, RM/ayar sabit), para paneli 46 px + ikonlu satırlar, lamba ışığı, gümüş banka cihazı, telefonda geri düğmesi/sekme
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.dt80=2;S.wi80=1;ds79().intro=1;S.cos.shop=1;S.bp=100;S.over=0;delete S.cos.led;ui()});await W(300);
  const sh=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));CTAB='stk';openTree(true,'shop');await W(200);const g=$('#ptree .ps-grid');
   const r={lab:COSC.find(x=>x[0]==='stk')[1],h:[...g.querySelectorAll('.sg81h')].map(x=>x.textContent).join('/'),n:g.querySelectorAll('.ld81').length,pr:[...g.querySelectorAll('[data-led81b]')].map(x=>/(\d+)/.exec(x.textContent)[1]).join()};
   g.querySelector('[data-led81b="buz"]').click();await W(200);r.bp=S.bp;r.led=JSON.stringify(S.cos.led);
   $('#ptree [data-led81b="ozel"]').click();await W(200);r.bp2=S.bp;r.ed=!!$('#ptree .le81');r.sw=$('#ptree .le81 .lp81').children.length;const sl=$('#ptree [data-led81l]');r.lmax=+sl.max;r.lmin=+sl.min;
   $('#ptree [data-led81c="210"]').click();$('#ptree [data-led81t="b"]').click();$('#ptree [data-led81c="30"]').click();$('#ptree [data-led81s]').click();await W(100);r.c=JSON.stringify(S.cos.ledC);r.cur=S.cos.led.set+':'+S.cos.led.a;
   S.over=1;openTree(true,'shop');await W(150);r.gold=$('#ptree .ps-grid').querySelectorAll('.ld81').length;S.over=0;closeTree();return r});
  add('v81d dükkân: "Bilgisayar süsleri" altında Stickerlar + LED\'ler, 5 set + Özel (Altın yalnız final sonrası), set 21 puan, Özel 42 puan; 24 renk + açıklık 42–64 (soluk yok)',
   sh.lab==='Bilgisayar süsleri'&&sh.h==='Stickerlar/LED\'ler'&&sh.n===6&&sh.gold===7&&/^21,21,21,21,21,42$/.test(sh.pr)&&sh.bp===79&&sh.bp2===37&&/"set":"buz","a":"#5ED8F5","b":"#FFFFFF","mod":1/.test(sh.led)&&sh.ed&&sh.sw===24&&sh.lmin===42&&sh.lmax===64&&/"a":"#/.test(sh.c)&&sh.cur.startsWith('ozel:#'),JSON.stringify(sh));
  const ld=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));led81(1);const cv=$('#led81'),cn=$('#lcx81'),m=$('#mon').getBoundingClientRect(),c=cn.getBoundingClientRect(),pw=$('#pw79').getBoundingClientRect();
   const r={cv:!!cv,cn:!!cn,in:c.right<=m.right&&c.bottom<=m.bottom&&c.left>m.left+m.width/2&&c.top>m.bottom-80,ovp:!(c.right<pw.left||c.left>pw.right||c.bottom<pw.top||c.top>pw.bottom),w:Math.round(c.width)+'x'+Math.round(c.height)};
   const ms=[];for(let i=0;i<5;i++){cn.click();ms.push(S.cos.led.mod)}r.ms=ms.join();r.lab=cn.querySelector('.lm81').textContent;r.vis=!cn.querySelector('.lm81').hidden;await W(1150);r.hid=cn.querySelector('.lm81').hidden;
   S.cos.led.mod=3;led81(1);const ph=[];let okp=1;for(let i=0;i<7;i++){led81();const t=performance.now(),v=cv._s.split(',')[0];ph.push(v);if(v!==String(Math.floor(t/2000)%2))okp=0;await W(400)}r.sw=okp&&new Set(ph).size===2;
   S.set.ledbl=0;await W(80);r.st=cv._s.split(',')[0];S.set.ledbl=1;S.cos.led.mod=1;led81(1);r.m1=cv._s.split(',')[0];
   const x=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let lit=0;for(let i=3;i<x.length;i+=4)if(x[i]===255)lit++;r.lit=lit>50;return r});
  add('v81d LED: şerit monitör çevresinde, sağ alt çenede 22×12 bağlayıcı (güç düğmesine değmez), tık = 5 mod döngüsü + 1 sn "Mod N", 3. mod 2 sn\'de değişir, ayar kapalıyken sabit',
   ld.cv&&ld.cn&&ld.in&&!ld.ovp&&ld.w==='22x12'&&ld.ms==='2,3,4,5,1'&&ld.lab==='Mod 1'&&ld.vis&&ld.hid&&ld.sw&&ld.st==='-1'&&ld.m1==='-1'&&ld.lit,JSON.stringify(ld));
  const mp=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.rob=1;S.spc=1;S.wl79=1;S.bw=D(1234);S.rw=0n;S.cash=BigInt('99999'+'0'.repeat(26));ui();wl79UI();await W(700);const c=$('#v62c .cv');
   const rows=[...document.querySelectorAll('#v62c .wl79 [data-w]')].map(d=>d.dataset.w+':'+!!d.querySelector('canvas.fc81')+':'+getComputedStyle(d.querySelector('small')).display+':'+getComputedStyle(d.querySelector('b span')||d.querySelector('b')).color).join(' ');
   const r={fs:parseFloat(getComputedStyle(c).fontSize),fit:c.scrollWidth<=c.clientWidth+1,rows};S.cash=D(1234);ui();await W(1600);r.fs2=parseFloat(getComputedStyle($('#v62c .cv')).fontSize);return r});
  add('v81d para paneli: bakiye 46 px (en uzun değer sığar, küçülür), Bobby yüz, Otomasyon robot ikonu, ikisi sakin fildişi (boşsa kırmızı), "Bobby" yazısı yok',
   mp.fs2===46&&mp.fit&&mp.fs<=46&&/bw:true:none:rgb\(201, 216, 204\)/.test(mp.rows)&&/rw:true:none:rgb\(255, 154, 143\)/.test(mp.rows),JSON.stringify(mp));
  const lp=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const c=$('#room2 .lampc');const r={cls:c.classList.contains('lcn81'),inner:!!c.querySelector('i'),sp:!!$('#room2 .lsp81'),mr:!!$('#mon .mrf81'),on:getComputedStyle(c).opacity};
   S.set.lamp=0;lampSync();await W(450);r.off=getComputedStyle($('#room2 .lampc')).opacity+'/'+getComputedStyle($('#room2 .lsp81')).opacity;S.set.lamp=1;lampSync();await W(450);r.on2=getComputedStyle($('#room2 .lampc')).opacity;return r});
  add('v81d lamba ışığı: yumuşak koni + masada leke + monitör kenar yansıması; kapanınca söner (0,3 sn), açılınca geri gelir',lp.cls&&lp.inner&&lp.sp&&lp.mr&&lp.on==='1'&&lp.off==='0/0'&&lp.on2==='1',JSON.stringify(lp));
  const bk=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.cash=D(1000);S.bw=0n;S.rw=0n;['bnk','oto'].forEach(k=>{if(!item81(k))S.dk81.it.push({k,x:-1,y:-1,in:null});S.dk81.got[k]=1});ui();goDesk79(0);openApp79('bnk');await W(150);const el=$('#app79 .ab79');
   const r={dev:!!el.querySelector('.bd81.bb81 .bsc81'),keys:el.querySelectorAll('.pc81 .ky81[data-pc]').length+'/'+el.querySelectorAll('.np81 [data-np81]').length,col:getComputedStyle(el.querySelector('.bsc81 .cd79[data-c="w"] b')).color};
   el.querySelector('[data-np81="2"]').click();el.querySelector('[data-np81="5"]').click();el.querySelector('[data-np81="0"]').click();el.querySelector('[data-np81="<"]').click();r.v=G.ba79;el.querySelector('[data-go]').click();await W(50);r.bw=String(S.bw/10000n);
   ['9','9','9','9'].forEach(d=>el.querySelector('[data-np81="'+d+'"]').click());r.cl=G.ba79;el.querySelector('.sk81').click();await W(50);r.dir=G.bt79;el.querySelector('.sk81').click();
   openApp79('oto');await W(250);r.oto=!!$('#app79 .ot108 .rm108 canvas')&&/Kasa|Wallet/.test($('#app79 .ot108').textContent)?'ok':'yok';
   G.mod='s';try{set68()}catch(e){}r.set=!!($('#mb')&&$('#mb [data-set="ledbl"]'))||'nomb';closeApp79();return r});
  add('v81d gümüş banka: gömme ekran (Bobby mavi; Otomasyon v108: atölye), %10/25/50/Hepsi tuşları, rakam tuşları (sil, üst sınır), sürgü Yatır↔Çek, Gönder çalışır',
   bk.dev&&bk.keys==='4/12'&&bk.col==='rgb(94, 216, 245)'&&bk.v==='25'&&bk.bw==='25'&&bk.cl==='975'&&bk.dir==='out'&&bk.oto==='ok',JSON.stringify(bk));
  add('v81d sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:844,height:390},isMobile:true,hasTouch:true}});
  const t=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.fix=1;S.dt80=2;ds79().intro=1;S.cos.own.led_nane=1;S.cos.led={set:'nane',a:'#57E39B',b:'#1FCB8F',mod:1};ui();goDesk79(0);await W(150);openApp79('trd');led81(1);await W(300);
   const bk=$('#bk79').getBoundingClientRect(),tb=$('.osbar .tabs.on'),c=$('#lcx81').getBoundingClientRect(),pw=$('#pw79').getBoundingClientRect();
   return {tabs:!tb||tb.getBoundingClientRect().left>=bk.right-1,bkv:!$('#bk79').hidden,ovp:!(c.right<pw.left||c.left>pw.right||c.bottom<pw.top||c.top>pw.bottom),fs:parseFloat(getComputedStyle($('#v62c .cv')).fontSize)}});
  add('v81d telefonda: Trading sekmeleri geri düğmesinin sağında, LED bağlayıcı güç düğmesine değmez, bakiye orantılı büyük',t.tabs&&t.bkv&&!t.ovp&&t.fs>46,JSON.stringify(t));
  add('v81d telefon sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3y) v82: başarım ızgarası 4×4 gümüş; ikram açılışında düşme yok; finalde paket dökme boyunca görünür; masaüstü klasör odağı + onay; kamera küçük resim + filtre; kedi balonlu tanıtım; final hayvan besleme + harita uzaklaşması
 if(SH())for(const tel of [0,1]){const w=await open(b,{q:'?nomenu',ctx:tel?{viewport:{width:844,height:390},deviceScaleFactor:1,isMobile:true,hasTouch:true}:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.en=100;S.dt80=2;const D=ds79();D.intro=1;const A=ac79();ACH79.forEach((x,i)=>{A[x.id].t=Math.min(x.k.length,i%4);A[x.id].c=Math.min(A[x.id].t,i%3)});save();ui();try{bk79()}catch(e){}openApp79('ach')});await W(900);
  const a=await w.evaluate(()=>{const l=document.querySelector('#app79 .al79'),c=[...l.querySelectorAll('.ac79')],cs=getComputedStyle(l).gridTemplateColumns.split(' ').length;
   const rs=c.map(e=>{const r=e.getBoundingClientRect();return r.width/r.height});const bg=getComputedStyle(c[0]).backgroundImage;const m=bg.match(/rgb\((\d+), (\d+), (\d+)\)/g)||[];const lum=m.map(s=>s.match(/\d+/g).map(Number)).map(([r,g,b])=>(r+g+b)/3);
   const ovf=c.filter(e=>e.scrollHeight>e.clientHeight+1).length,el=document.querySelector('#app79 .ap82');return {n:c.length,cs,rmin:Math.min(...rs),rmax:Math.max(...rs),lum:lum.length?Math.min(...lum):0,ovf,sc:el.scrollHeight>el.clientHeight+1,rows:new Set(c.map(e=>Math.round(e.getBoundingClientRect().top))).size}});
  add('v82a başarımlar 4×4 kare gümüş kutucuk, taşma yok '+(tel?'telefon':'masa'),a.n===16&&a.cs===4&&a.rows===4&&a.rmin>.9&&a.rmax<1.1&&a.lum>150&&!a.ovf&&!a.sc,JSON.stringify(a));
  if(!tel){await w.evaluate(()=>{localStorage.removeItem('trading-idle-foto');goDesk79(0);openApp79('cam')});await W(800);
   await w.click('#app79 [data-f82="sp"]');await W(200);await w.click('#app79 [data-sh]');await W(600);
   const px=async()=>w.evaluate(async()=>{const F=fotos79();const im=new Image();im.src=F[F.length-1].d;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data;let r=0,b=0,mx=0;for(let i=0;i<d.length;i+=4){r+=d[i];b+=d[i+2];mx=Math.max(mx,Math.abs(d[i]-d[i+1]),Math.abs(d[i+1]-d[i+2]))}const n=d.length/4;return {r:Math.round(r/n),b:Math.round(b/n),mx,th:!!document.querySelector('#app79 .th82'),n:F.length}});
   const k1=await px();await w.click('#app79 [data-f82="bw"]');await W(150);await w.click('#app79 [data-sh]');await W(500);const k2=await px();
   await w.click('#app79 .th82');await W(500);const k3=await w.evaluate(()=>({app:G.app79,gv:!!$('#gv79')}));
   add('v82c kamera filtreli çeker (Sepya sıcak, Siyah-Beyaz gri), sağ altta küçük resim galeriyi açar',k1.th&&k1.r>k1.b+8&&k2.mx<=2&&k2.n===2&&k3.app==='gal'&&k3.gv,JSON.stringify([k1,k2,k3]));
   await w.evaluate(()=>{try{const g=$('#gv79');if(g)g.remove()}catch(e){}goDesk79(0);closeApp79();S.set.cf82=0;save()})}
  await w.evaluate(()=>{goDesk79(0);openApp79('d:dgr')});await W(500);
  const f1=await w.evaluate(()=>({fz:!!$('#dsk79 .fz82'),fo:$('#os79').classList.contains('fo82'),fd:G.fd81,n:dk81().it.filter(i=>i.in==='dgr').length}));
  {const o=await w.evaluate(()=>{const r=$('#os79').getBoundingClientRect();return [r.x+30,r.y+r.height*.5]});await w.mouse.click(o[0],o[1]);await W(300)}
  const f2=await w.evaluate(()=>({fd:G.fd81,fz:!!$('#dsk79 .fz82')}));
  add('v82b klasör açılınca yalnız bilgisayar içi kararır, dışına dokununca kapanır '+(tel?'telefon':'masa'),f1.fz&&f1.fo&&f1.fd==='dgr'&&f1.n>0&&!f2.fd&&!f2.fz,JSON.stringify([f1,f2]));
  await w.evaluate(()=>ask82(['d:dgr']));await W(250);
  const c1=await w.evaluate(()=>({dc:!!$('#os79 .dc82'),t:($('#os79 .dc82 p')||{}).textContent||'',foc:document.activeElement&&document.activeElement.dataset.dc82,inMon:(()=>{const a=$('#os79 .dc82').getBoundingClientRect(),m=$('#os79').getBoundingClientRect();return a.left>=m.left&&a.right<=m.right&&a.top>=m.top&&a.bottom<=m.bottom})()}));
  await w.click('#os79 .dc82 [data-dc82="n"]');await W(200);const c2=await w.evaluate(()=>({dc:!!$('#os79 .dc82'),dgr:!!item81('d:dgr')}));
  await w.evaluate(()=>ask82(['d:dgr']));await W(250);await w.click('#os79 .dc82 [data-dc82="y"]');await W(300);
  const c3=await w.evaluate(()=>({dgr:!!item81('d:dgr'),inner:dk81().it.filter(i=>i.in==='dgr').length,dc:!!$('#os79 .dc82')}));
  add('v82b silmede bilgisayar içinde «emin misin», Vazgeç korur, Sil klasörü içindekilerle siler '+(tel?'telefon':'masa'),c1.dc&&c1.foc==='n'&&c1.inMon&&/5/.test(c1.t)&&!c2.dc&&c2.dgr&&!c3.dgr&&c3.inner===0&&!c3.dc,JSON.stringify([c1,c2,c3]));
  await w.evaluate(()=>{closeApp79&&closeApp79();S.cv79=0;S.shop67=1;S.shopOn=1;S.cash=10n**8n;S.an[G.ci]=2;save();ui();cv79Start()});await W(900);
  const v1=await w.evaluate(()=>{const o=$('#cv79o .cb82');if(!o)return {none:1};const t=o.getBoundingClientRect(),c=$('#catw').getBoundingClientRect(),k=document.querySelector('#up68 .uc68[data-k="cup"]').getBoundingClientRect(),cs=getComputedStyle(o);
   const ax=c.left+c.width/2,ay=c.top+c.height*.06;return {ab:t.bottom<=ay&&ay-t.bottom<40,cx:ax>=t.left&&ax<=t.right,hit:!(t.right<k.left||t.left>k.right||t.bottom<k.top||t.top>k.bottom),bg:cs.backgroundColor,col:getComputedStyle(o.querySelector('.h83')).color,h:getComputedStyle($('#catsay66')).visibility,dm:!!$('#cv79o .cv83'),tl:getComputedStyle(o.querySelector('.t83')).display}});
  add('v83 Volatilite eğitimi: oyun başı balonu kedinin başının üstünde (kuyruklu), karartmada kart + kedi siluet '+(tel?'telefon':'masa'),!v1.none&&v1.ab&&v1.cx&&!v1.hit&&v1.bg==='rgba(11, 16, 36, 0.97)'&&v1.col==='rgb(255, 182, 39)'&&v1.h==='hidden'&&v1.dm&&v1.tl==='block',JSON.stringify(v1));
  {const r=await w.evaluate(()=>{const q=document.querySelector('#up68 .uc68[data-k="cup"] [data-u68]').getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});await w.mouse.click(r[0],r[1]);await W(400)}
  const v2=await w.evaluate(()=>({o:!!$('#cv79o'),cv:S.cv79}));
  await w.evaluate(()=>{S.wi80=0;wi80Intro()});await W(900);
  const v3=await w.evaluate(()=>{const x=$('#fc80 .tx80');if(!x)return {none:1};const t=x.getBoundingClientRect(),c=$('#catw').getBoundingClientRect(),el=FC80.el(),r=el&&el.getBoundingClientRect(),cs=getComputedStyle(x);
   const ax=c.left+c.width/2,ay=c.top+c.height*.06;return {ab:t.bottom<=ay&&ay-t.bottom<40,gap:Math.round(ay-t.bottom),cx:ax>=t.left&&ax<=t.right,hit:r?!(t.right<r.left||t.left>r.right||t.bottom<r.top||t.top>r.bottom):null,bg:cs.backgroundColor,col:getComputedStyle(x.querySelector('.h83')).color,ct:$('#fc80').classList.contains('ct83'),cv:!!$('#fc80 .cv83')}});
  add('v83 tanıtımlar (Wi-Fi): oyun başı balonu kedinin başının üstünde, hedefle çakışmaz, kedi siluetle aydınlık '+(tel?'telefon':'masa'),!v2.o&&v2.cv===1&&!v3.none&&v3.ct&&v3.cv&&v3.ab&&v3.cx&&v3.hit===false&&v3.bg==='rgba(11, 16, 36, 0.97)'&&v3.col==='rgb(255, 182, 39)',JSON.stringify([v2,v3]));
  await w.evaluate(()=>{try{for(let i=0;i<8&&FC80.on;i++)FC80.end()}catch(e){}S.wi80=2;save()});await W(300);
  if(!tel){await w.evaluate(()=>{goDesk79(0);closeApp79();S.pr=0;S.open=COINS.map((_,i)=>i<5?1:0);S.fu=0;S.food=0;save();SD='';ui();window.__td=0;new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.id==='tdrop66')window.__td++}))).observe(document.body,{childList:true,subtree:true});openFood();ui()});await W(1600);
   const t=await w.evaluate(()=>({td:window.__td,fu:S.fu,food:S.food}));add('v82a ikram açılınca satın almadan ekrandan düşme animasyonu yok',t.td===0&&t.fu===1&&t.food===0,JSON.stringify(t));
   await w.evaluate(()=>{S.pr=3;S.op79=3;S.fu=1;S.food=1;save();ui();sackIntro(true)});await W(1500);await w.evaluate(()=>{document.querySelector('#bigsack .it-givb').click()});await W(2600);
   const p=await w.evaluate(()=>{const b=$('#bigsack'),r=b.getBoundingClientRect(),bw=$('#bowl').getBoundingClientRect();return {pour:!!G.pour,cls:b.className,w:r.width,h:r.height,d:Math.round(Math.hypot(r.x+r.width/2-(bw.x+bw.width/2),r.y+r.height/2-(bw.y+bw.height/2)))}});
   add('v82a finalde altın paket dökme boyunca kabın üstünde görünür',p.pour&&/it-pour/.test(p.cls)&&p.w>20&&p.h>20&&p.d<200,JSON.stringify(p))}
  add('v82 '+(tel?'telefon':'masa')+' konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3y-f) v83/v108: masaüstü tanıtımı oyuncunun işlem yaptığı 2. tur (15 sn) bitince açılır, tur içinde açılmaz; bitmiş turda "Başla"ya basılırsa önce tanıtım; masaüstü arka planı ilk hali
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.introDone=1;S.cat66=1;S.shop67=1;S.shopOn=1;S.cv79=1;S.wi80=1;S.vt66=1;S.in76=1;S.dt80=0;S.cash=D(500);S.fr108=0;st79().a.n=0;save()});
  await w.goto(w.url().replace('?nomenu',''));await W(1500);await w.evaluate(()=>{try{menuHide()}catch(e){}});await W(600);await w.evaluate(()=>{SIL.steps.length=0;silNext()});
  /* iki gerçek tur: her turda bir işlem, 15. saniyeye gelince tur biter (G.gt ileri alınır) */const lg=[];let r=null;for(let k=0;k<2;k++){await w.evaluate(()=>{if(SIL.cur){SIL.steps.length=0;silNext()}if(G.st==='done')act();if(G.st!=='active')act()});await W(700);await w.evaluate(()=>{buy()});await W(400);await w.evaluate(()=>{if(G.pt)settle(G.pt,'manual')});await W(900);const mid=await w.evaluate(()=>({fc:FC80.on,desk:deskOn79(),st:G.st}));await w.evaluate(()=>{G.gt=14.9});for(let i=0;i<30;i++){await W(200);r=await w.evaluate(()=>{if(SIL.cur&&!FC80.on){SIL.steps.length=0;silNext()}return {fc:FC80.on,dt:S.dt80,st:G.st,fr:S.fr108,desk:deskOn79()}});if(r.fc||(k===0&&i>12))break}lg.push([mid,r])}
  add('v83/v108 masaüstü 1. tur bitince açılmaz, 2. tur içinde açılmaz, 2. turun 15 saniyesi dolunca açılır ve kedi o zaman konuşur',!lg[0][0].fc&&!lg[0][1].fc&&!lg[0][1].desk&&lg[0][1].fr===1&&!lg[1][0].fc&&!lg[1][0].desk&&r.fc===1&&r.dt===1&&r.desk&&r.st==='done'&&r.fr===2,JSON.stringify(lg));
  const s2=await w.evaluate(async()=>{const Wt=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<9&&FC80.on;i++)FC80.end(true);await Wt(100);S.dt80=0;S.fr108=2;save();try{bk79()}catch(e){}try{openApp79('trd')}catch(e){}G.pt=null;G.st='ready';start();const a={fc:FC80.on,st:G.st,desk:deskOn79()};
   await Wt(500);return {a,b:{fc:FC80.on,st:FC80.step()}}});
  {const p=await w.evaluate(()=>{const s=$('#stage').getBoundingClientRect();return [s.left+s.width*.4,s.top+s.height*.5]});await w.mouse.click(p[0],p[1]);await W(400)}
  s2.c=await w.evaluate(()=>{const r={st:FC80.on?FC80.step():-1};for(let i=0;i<8&&FC80.on;i++)FC80.end(true);S.dt80=2;try{bk79()}catch(e){}return r});
  add('v83 tanıtım beklerken "Başla" önce masaüstü tanıtımını açar; her yere dokunarak ilerler (takılmaz)',s2.a.fc===1&&s2.a.st==='ready'&&s2.a.desk&&s2.b.fc===1&&s2.b.st===0&&s2.c.st===1,JSON.stringify(s2));
  const bg=await w.evaluate(async()=>{dk81().wall='';goDesk79(0);await new Promise(r=>setTimeout(r,300));const d=$('#dsk79'),cs=getComputedStyle(d);return {wp:d.classList.contains('wp81'),img:cs.backgroundImage,col:cs.backgroundColor}});
  add('v83 masaüstü arka planı ilk hali (düz lacivert #16204A, duvar kâğıdı yok)',!bg.wp&&bg.img==='none'&&bg.col==='rgb(22, 32, 74)',JSON.stringify(bg));
  add('v83 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3y-g) v83 final: güneşli oda, pencereden çıkış, sürekli mama (dokunma ekstra vermez), 10× hayvan, v81 mahallesi, toz bulutlar doğru yönde, takılma yok
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui();endGame()});const tr0=Date.now();await W(3000);await w.waitForFunction(()=>FIN83.ready,null,{timeout:15000}).catch(()=>{});   /* v102: ince pikselli sahneler odada ~3–6 sn'de hazırlanır (oda ≥ 40 sn sürer) */
  const sun=await w.evaluate(()=>({ov:WX73.ov,st:!!WX73.st,rdy:FIN83.ready}));sun.ms=Date.now()-tr0;
  await w.evaluate(()=>{window.__finGo=1});let wz=0,bub=0;for(let i=0;i<50;i++){await W(100);const q=await w.evaluate(()=>({wz:$('#stage').classList.contains('wz83'),b:!!document.querySelector('#end .wb83.on'),fn:!!window.fn81&&SK78.on}));wz|=q.wz;bub|=q.b;if(q.fn)break}
  const i0=await w.evaluate(()=>({intro:fn81.intro,st:fn81.stage,init:fn81.initMs}));await W(2600);
  add('v83 final odası güneşli (açık hava, fırtına yok); "Hadi dışarı bakalım" balonu, pencere yakınlaşır (çıtalar çekilir), sokağa aşağı bakışla inilir',sun.ov===0&&!sun.st&&sun.rdy&&bub&&wz&&i0.intro&&i0.st===1&&i0.init<250,JSON.stringify({sun,bub,wz,i0}));
  await W(6000);const g1=await w.evaluate(()=>({g:fn81.grains,n:fn81.animalsN,tb:fn81.tapBonus,hs:fn81.houseFills.filter(v=>v>0).length}));
  const r=await w.evaluate(()=>{const c=$('#sk78 canvas').getBoundingClientRect();return [c.left,c.top,c.width,c.height]});for(let i=0;i<8;i++){await w.mouse.click(r[0]+r[2]*(.2+.08*i),r[1]+r[3]*.62);await W(150)}await W(1100);const g2=await w.evaluate(()=>fn81.grains);
  add('v83 sokak: mama saniyede ~90 tane kendiliğinden akar, dokunmak ekstra mama atmaz; 100\'den çok hayvan (v82: 36); diğer evler dolmaz',g1.g>=70&&g1.g<=110&&g2<=110&&g1.tb===0&&g1.n>100&&g1.hs===0,JSON.stringify({g1,g2}));
  const smp=()=>w.evaluate(async()=>{const c=$('#sk78 canvas'),s=document.createElement('canvas');s.width=16;s.height=9;const t=s.getContext('2d',{willReadFrequently:true});t.imageSmoothingEnabled=true;t.imageSmoothingQuality='high';const o=[];let pv=null;const s2=document.createElement('canvas');s2.width=2;s2.height=2;const t2=s2.getContext('2d',{willReadFrequently:true});
   for(let q=0;q<150;q++){t.drawImage(c,0,0,16,9);const d=t.getImageData(0,0,16,9).data;let av=[0,0,0];for(let i=0;i<d.length;i+=4){av[0]+=d[i];av[1]+=d[i+1];av[2]+=d[i+2]}av=av.map(v=>v/144);
    const cw=c.width,ch=c.height;t2.clearRect(0,0,2,2);[[0,0],[cw-1,0],[0,ch-1],[cw-1,ch-1]].forEach(([X,Y],i)=>t2.drawImage(c,X/(c.q||1),Y/(c.q||1),1/(c.q||1),1/(c.q||1),i&1,i>>1,1,1));const cp=t2.getImageData(0,0,2,2).data,cor=[0,1,2,3].map(i=>cp[i*4+3]?cp[i*4]+cp[i*4+1]+cp[i*4+2]:0);
    o.push({j:pv?Math.max(...av.map((v,i)=>Math.abs(v-pv[i]))):0,c:Math.min(...cor)});pv=av;await new Promise(r=>requestAnimationFrame(r))}
   return {j:+Math.max(...o.map(q=>q.j)).toFixed(1),c:Math.min(...o.map(q=>q.c))}});
  await w.evaluate(()=>fn81.go(3));const z1=await smp();await W(3000);   /* v86: 2. aşama yok → İstanbul */
  const m1=await w.evaluate(()=>({st:fn81.stage,mi:fn81.minis,hn:fn81.houses2n,blk:!!fn81.blk2,g:fn81.grains}));
  await w.evaluate(()=>fn81.go(3));const z2=await smp();await W(2500);const b3=await w.evaluate(()=>({st:fn81.stage,mi:fn81.minis}));
  add('v86/v102 sokak→İstanbul uzaklaşma: köşeler dolu, ardışık karelerde renk farkı < 40 (sert kesme ~150)',z1.c>0&&z2.c>0&&z1.j<40&&z2.j<40,JSON.stringify({z1,z2}));
  add('v86 İstanbul: 4200 hayvan noktası (en çok 4400); yakın İstanbul aşaması yok',m1.st===3&&b3.st===3&&b3.mi>=4200&&b3.mi<=4400,JSON.stringify({m1,b3}));
  /* v85: İstanbul'da imleç altına bol mama; 3. fotoğraf Avrupa ve Türkiye (beyaz kesme, hayvansız, imleçle hızlı dolar); dünyada hayvan çizilmez */
  const sweep=async n=>{for(let i=0;i<n;i++){const t=i/n*6.28*2;await w.mouse.move(800+Math.cos(t)*300,450+Math.sin(t*1.3)*200);await W(100)}};
  const p30=await w.evaluate(()=>fn81.frac);await sweep(30);const p31=await w.evaluate(()=>fn81.frac);
  await w.evaluate(()=>fn81.go(4));const z3=await smp();await W(300);const e0=await w.evaluate(()=>({st:fn81.stage,f:fn81.frac4,mi:fn81.minis,land:fn81.euLand}));await sweep(30);const e1=await w.evaluate(()=>({st:fn81.stage,f:fn81.frac4,lg:+fn81.longest.toFixed(1)}));
  add('v85 İstanbul: imleç 3 sn gezinince en az %5 dolar; sonra Avrupa ve Türkiye sert kesme olmadan gelir, hayvan noktası yok, imleçle 3 sn\'de en az %10 dolar; en uzun kare < 60 ms',p31-p30>=.05&&z3.j<40&&e0.st===4&&e0.mi===0&&e0.land>5000&&e1.st===4&&e1.f-e0.f>=.1&&e1.lg<60,JSON.stringify({p30,p31,z3,e0,e1}));
  await w.evaluate(()=>fn81.go(5));await W(3000);await w.evaluate(()=>fn81.fill(5));await W(1500);
  const g=await w.evaluate(()=>({st:fn81.stage,mi:fn81.minis,fd:Math.round(fn81.fed)}));
  add('v85 dünya: hayvan noktası çizilmez, beslenen sayısı yine artar',g.st===5&&g.mi===0&&g.fd>1e9,JSON.stringify(g));
  add('v83 final sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3y-h) v84 son düzeltmeler: yalnız kara doyar, dünya uzakta, mahalle = Boğaz ×4, kapanış fotoğrafı, Teşekkürler kaydırması takılmaz
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui();endGame();setTimeout(()=>sk78Start(false),300)});await W(2500);
  const m=await w.evaluate(()=>({md:fn81.mahDiff,hn:fn81.houses2n,GRr:fn81.GRr,exp:Math.max(30,Math.round(Math.min(fn81.W*.22,fn81.H*.3)))}));
  add('v84 mahalle = Boğaz hücre kuralı ×4 (¼ küçüğü Boğaz\'la ortalama renk farkı ≤ 25, ≥ 200 ev); dünya daha uzakta (GRr = min(W·0,22, H·0,30))',m.md<=25&&m.hn>=200&&m.GRr===m.exp,JSON.stringify(m));
  await w.evaluate(()=>fn81.go(5));await W(1200);let sea=0;for(let i=0;i<20;i++){await w.mouse.move(700+i*12,430+(i%5)*12);await W(200);sea=Math.max(sea,await w.evaluate(()=>fn81.landOnly))}
  const g1=await w.evaluate(()=>fn81.frac);await w.evaluate(()=>fn81.fill(5));await W(900);const g2=await w.evaluate(()=>({sea:fn81.landOnly,dny:fn81.dny}));
  add('v84 dünya: mama yalnız karayı kaplar (denizde altın hiç yok), tamamlanınca da deniz boş',sea===0&&g1>0&&g2.sea===0&&g2.dny===1,JSON.stringify({sea,g1,g2}));
  await W(5500);const ph=await w.evaluate(()=>{const c=$('#sk78 canvas'),s=document.createElement('canvas');s.width=4;s.height=4;const t=s.getContext('2d',{willReadFrequently:true});t.drawImage(c,0,0,4,4);const d=t.getImageData(0,0,4,4).data;let r=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];b+=d[i+2]}return {ph:fn81.phase,photo:fn81.photo,warm:r>b*1.15}});
  add('v84 "Herkes doydu." arkasında sokağın gün batımı aile fotoğrafı (oda yerine; sıcak ton)',ph.ph==='close'&&ph.photo&&ph.warm,JSON.stringify(ph));
  await w.evaluate(()=>{try{SK78.stop&&SK78.stop()}catch(e){}crOpen81()});await W(800);
  const y=()=>w.evaluate(()=>cr81.y);const v=await w.evaluate(()=>{const r=$('#cr81 .crv81').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});
  await w.mouse.move(...v);await w.mouse.wheel(0,200);await W(300);const a0=await y();await W(2600);const a1=await y();
  await w.mouse.down();await w.mouse.move(v[0],v[1]-80,{steps:4});await w.mouse.up();await W(300);const b0=await y();await W(2600);const b1=await y();
  await w.evaluate(()=>{const e=$('#cr81 .crv81'),r=e.getBoundingClientRect(),o={bubbles:true,pointerId:7,pointerType:'touch',clientX:r.left+50,clientY:r.top+200};e.dispatchEvent(new PointerEvent('pointerdown',o));e.dispatchEvent(new PointerEvent('pointermove',{...o,clientY:r.top+150}))});await W(300);const c0=await y();const dr=await w.evaluate(()=>cr81.drag);await W(3000);const c1=await y();
  add('v84 Teşekkürler: tekerlek, sürükleme ve bırakma olayı kaybolan dokunmadan sonra kaydırma 3 sn içinde kendiliğinden sürer',a1>a0+5&&b1>b0+5&&dr&&c1>c0+5,JSON.stringify({a0,a1,b0,b1,dr,c0,c1}));
  await w.evaluate(()=>{$('#cr81').remove();S.set.rm=1;crOpen81()});await W(600);const r0=await y();await W(2500);const r1=await y();await w.evaluate(()=>{const e=$('#cr81 .crv81'),r=e.getBoundingClientRect(),o={bubbles:true,pointerId:9,pointerType:'touch',clientX:r.left+50,clientY:r.top+200};e.dispatchEvent(new PointerEvent('pointerdown',o));e.dispatchEvent(new PointerEvent('pointermove',{...o,clientY:r.top+120}));window.dispatchEvent(new Event('touchend'))});await W(300);const t0=await y();await W(2200);const t1=await y();await w.evaluate(()=>{S.set.rm=0});
  add('v85 Teşekkürler: hareket azaltılmışken de kayar; dokunma bitince (touchend) sürer',r1>r0+5&&t1>t0+5,JSON.stringify({r0,r1,t0,t1}));
  add('v84 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 3y-i) v86 final: 4 fotoğraf (1/4 mahalle, 2/4 İstanbul, 3/4 Avrupa ve Türkiye, 4/4 dünya), beyaz kesme, "…doydu!" levhası, açılış halkaları, kepçe
 if(SH()){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui();endGame();setTimeout(()=>sk78Start(false),300)});await W(2500);
  await w.evaluate(()=>fn81.seed(12345));
  const h1=await w.evaluate(()=>({st:fn81.stage,tx:[...document.querySelectorAll('#sk78 *')].filter(e=>!e.children.length&&e.textContent.trim()&&+getComputedStyle(e).opacity>0).map(e=>e.className+':'+e.textContent.trim())}));
  add('v102 final sahnesinde yazı yok: yalnız Atla düğmesi (sayaç, aşama adı, ipucu, yer adı, küçük fotoğraf kalktı)',h1.st===1&&h1.tx.length===1&&/^sk78b/.test(h1.tx[0])&&await w.evaluate(()=>!document.querySelector('.hd78,.st86,.dn86,.lb86,.hn86,.pl100,.sh100,.ct100')),JSON.stringify(h1));
  await W(1200);
  await w.evaluate(()=>fn81.fill(1));await W(250);const d1=await w.evaluate(()=>({st:fn81.st,bu:fn81.burst}));
  await w.evaluate(()=>{window.__t=[]});const tm=[];for(let i=0;i<30;i++){tm.push(await w.evaluate(()=>[fn81.st,fn81.stage,+fn81.trn.toFixed(2)]));await W(100)}
  const zk=await w.evaluate(()=>({n:fn81.zoomN,p:fn81.zoomPlan}));add('a1+v88 mahalle → İstanbul kesintisiz uzaklaşma (beyaz kesme yok, v88: sokak → mahalle → İstanbul 2 katman)',zk.n>=10&&zk.p&&zk.p.from===1&&zk.p.to===3&&zk.p.n===2,JSON.stringify(zk));
  const sawCut=tm.some(x=>x[0]==='cut'),first3=tm.findIndex(x=>x[1]===3);
  add('v86/v102 1. aşama bitince ev taşar (girdi kapalı, levha yok) → kesintisiz geçiş → İstanbul (3)',d1.st==='done'&&d1.bu&&sawCut&&first3>0,JSON.stringify({d1,first3,sawCut}));
  await W(2000);
  const o3=await w.evaluate(()=>({st:fn81.stage,ex:fn81.seen.join(','),cuts:fn81.cuts}));
  add('v86 İstanbul: görülen aşamalar 1,3 (2 yok), geçiş sayısı 1',o3.st===3&&o3.ex==='1,3'&&o3.cuts===1,JSON.stringify(o3));
  await w.evaluate(()=>fn81.go(2));await W(1700);const r2=await w.evaluate(()=>fn81.stage);
  add('v86 2. aşama (yakın İstanbul) kalktı: go(2) → İstanbul uzaktan (3)',r2===3,String(r2));
  const p0=await w.evaluate(()=>fn81.pour);for(let i=0;i<20;i++){await w.mouse.move(600+i*12,420+(i%4)*8);await W(60)}
  const sc=await w.evaluate(()=>({cur:getComputedStyle($('#sk78 canvas')).cursor,pour:fn81.pour,fr:fn81.frac}));
  add('v86/a1 İstanbul: imleç altında mama poşeti yok (a1-E4), imleç hareket ederken yoğun mama (dökme sayacı artar)',!/url|none/.test(sc.cur)&&sc.pour>p0+20,JSON.stringify({p0,sc}));
  await w.evaluate(()=>fn81.fill(3));await W(1500);await W(3600);
  const o4=await w.evaluate(()=>({st:fn81.stage,seen:fn81.seen.join(',')}));
  add('v86 İstanbul → Avrupa ve Türkiye (3/4); sıra 1,3,4',o4.st===4&&o4.seen==='1,3,4',JSON.stringify(o4));
  await w.evaluate(()=>fn81.fill(4));await W(5400);
  const o5=await w.evaluate(()=>({st:fn81.stage}));
  add('v86 Avrupa → dünya (4/4)',o5.st===5,JSON.stringify(o5));
  const rot0=await w.evaluate(()=>fn81.rot);await w.keyboard.press('ArrowRight');await W(300);const rot1=await w.evaluate(()=>({r:fn81.rot,v:fn81.spin}));
  add('v86 dünya: ok tuşu küreyi döndürür (eylemsizlik)',Math.abs(rot1.r-rot0)>.02||Math.abs(rot1.v)>.05,JSON.stringify({rot0,rot1}));
  const sk0=await w.evaluate(()=>fn81.stage);
  await w.evaluate(()=>fn81.fill(5));await W(1600);const cl=await w.evaluate(()=>({st:fn81.st,ph:fn81.phase}));await W(1500);const cl2=await w.evaluate(()=>({ph:fn81.phase}));
  add('v86 dünya bitince kapanış (close)',cl2.ph==='close',JSON.stringify({cl,cl2}));
  const sp=await w.evaluate(()=>({t:$('#sk78 .ht79f').textContent}));let tcr=0;for(let i=0;i<64&&!tcr;i++){await W(250);if(await w.evaluate(()=>!!$('#cr81')))tcr=(i+1)*250}const sp2=await w.evaluate(()=>({nt:!!$('#nt102'),sit:!!(window.nt102t&&nt102t.scene())}));
  add('v88 kapanış: "Tüm sokak hayvanları doydu.", balkon yok, jenerik ≤ 14 sn içinde kendiliğinden, gece göğünün üstünde açılır',/Tüm sokak hayvanları doydu|Every street animal is fed/.test(sp.t)&&sp2.nt&&sp2.sit&&tcr>0&&tcr<=14000,JSON.stringify({sp,sp2,tcr}));
  await w.evaluate(()=>{const s=$('#cr81 [data-cr81="skip"]');s&&s.click()});let en88=0;for(let i=0;i<20&&!en88;i++){await W(250);en88=await w.evaluate(()=>!!$('#en87'))}const rl88=await (async()=>{await W(3000);await w.reload();await W(2500);return w.evaluate(()=>!!$('#en87'))})();
  add('v88 jenerik Geç → ~1,5 sn sonra kendiliğinden Teşekkürler son ekranı; yenileyince yine son ekran',en88&&rl88,JSON.stringify({en88,rl88}));await w.evaluate(()=>$('#en87 [data-en87="menu"]').click());await W(900);const mn=await w.evaluate(()=>({menu:$('#menu').classList.contains('on'),en:!!$('#en87'),sk:SK78.on,room:S.room81}));
  add('a1 son ekran "Ana ekrana dön": ana menü açılır, final kapanır',mn.menu&&!mn.en&&!mn.sk&&mn.room===1,JSON.stringify(mn));
  await w.evaluate(()=>{try{menuHide&&menuHide()}catch(e){}crOpen81()});await W(700);const vv=await w.evaluate(()=>{const r=$('#cr81 .crv81').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});
  await w.mouse.move(...vv);await w.mouse.down();await w.mouse.move(vv[0],vv[1]-60,{steps:3});const j0=await w.evaluate(()=>cr81.y);await W(4500);const j1=await w.evaluate(()=>cr81.y);await w.mouse.up();
  add('a1 jenerik: sürükleme bırakılmasa bile (basılı kalsa) kayma en geç ~4 sn içinde kendiliğinden sürer',j1>j0+5,JSON.stringify({j0,j1}));
  add('v86 sayfasında konsol hatası yok',w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // v100 + v102 final: gezen paket, pencereden çıkış, yüzler, martı, uçak, deklanşör, kendiliğinden jenerik, son ekran, devam (masa + telefon + RM)
 if(SH()){for(const tel of [0,1]){const T=tel?' (telefon)':'';const w=await open(b,{q:'?nomenu',lang:tel?'en':'tr',ctx:tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms),E=(f,a)=>w.evaluate(f,a);
  const prep=()=>{Object.assign(S,{fix:1,introDone:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,wi80:1,in76:1,dt80:2,hintOff:1,pr:3,rob:1,fu:1});ds79().intro=1;for(let i=0;i<20;i++)S.open[i]=1;for(let k=0;k<4;k++)S.co[k]=1;S.food=1;S.op79=3;['ser','guv','sar'].forEach(k=>sv98().nb[k]=1);econSync();ui()};
  await E(prep);await E(()=>{catSay66('x');endGame();window.__say=0;setInterval(()=>{catSay66('y');if(document.querySelector('#catsay66.on'))__say++},300)});
  await w.waitForFunction(()=>window.__fin&&__fin.left,null,{timeout:45000}).catch(()=>{});const r0=await E(()=>({left:__fin.left,sx:__fin.sx,w:innerWidth,say:__say}));
  await E(()=>{window.__fl=[];const q=setInterval(()=>{if(!$('#stage').classList.contains('wz83')&&!SK78.on)return;const t=performance.now();window.__f0=window.__f0||t;if(SK78.on){window.__f1=t-__f0;clearInterval(q);return}__fl.push([!!FX.win,__fin.flood,!!document.querySelector('#rot .win .vw102'),$('#fx').style.transform])},40);window.__finGo=1});
  await w.waitForFunction(()=>window.__f1,null,{timeout:12000}).catch(()=>{});const fl=await E(()=>({t:Math.round(window.__f1||0),n:__fl.length,sel:__fl.some(q=>q[0]||q[1]!==undefined),vw:__fl.length&&__fl.every(q=>q[2]),zm:__fl.some(q=>/scale/.test(q[3])),left:!!document.querySelector('.vw102')}));
  add('v100 oda: oyuncu durunca paket sola gezer, finalde ipucu balonu çıkmaz'+T,r0.left&&r0.say===0,JSON.stringify(r0));
  add('v102 odadan çıkış: mama pencereden uçmaz (dağ odayla birlikte yakınlaşır), camda finalin manzarası durur, sokağa ≤ 5 sn'+T,fl.t>0&&fl.t<5000&&!fl.sel&&fl.vw&&fl.zm&&!fl.left,JSON.stringify(fl));
  await W(5500);const cv=await E(()=>{const r=document.querySelector('#sk78 canvas').getBoundingClientRect();return [r.left,r.top,r.width,r.height,fn81.W,fn81.H]}),px=(X,Y)=>[cv[0]+X/cv[4]*cv[2],cv[1]+Y/cv[5]*cv[3]];
  const c0=await E(()=>({k:fn81.cast.map(a=>a.k).join(),c:[fn81.cast[0].x+fn81.cast[0].w/2,fn81.cast[0].y+fn81.cast[0].h/2],p:fn81.pet}));await w.mouse.click(...px(...c0.c));await W(120);const c1=await E(()=>({p:fn81.pet,g:fn81.grains}));
  add('v100 sokak: kedi + Bobby kapıda, tanışılan 3 komşu çatıda; dokununca sever, mama artmaz'+T,c0.k==='cat,dog,nb,nb,nb'&&c1.p===c0.p+1&&c1.g<=110,JSON.stringify({c0,c1}));
  await E(()=>fn81.fill(1));await w.waitForFunction(()=>fn81.stage===3&&fn81.trn<0,null,{timeout:9000});await W(300);
  const i0=await E(()=>({n:document.querySelectorAll('.pi100,.pl100,.ct100,.lb86').length,al:fn81.album,d:fn81.minis,exp:Math.max(900,Math.round(4200*Math.min(1,fn81.W*fn81.H/360000)))+60}));
  const tg=[.62,.4];for(let i=0;i<30;i++){await w.mouse.move(...px(cv[4]*tg[0]+(i%3),cv[5]*tg[1]));await W(100)}const g1=await E(()=>fn81.gulls);
  add('v102 İstanbul: yer adı yok; nokta sayısı alana göre, 1. fotoğraf çekildi, martılar imlece gelir'+T,i0.n===0&&i0.d===i0.exp&&i0.al==='1'&&Math.hypot(g1[0]-cv[4]*tg[0],g1[1]-cv[5]*tg[1])<60,JSON.stringify({i0,g1}));
  await E(()=>fn81.go(5));await w.waitForFunction(()=>fn81.trn<0,null,{timeout:9000});await W(300);const m=px(cv[4]/2+8,cv[5]/2+20);await w.mouse.click(...m);const f0=await E(()=>fn81.frac);await W(6000);const f1=await E(()=>({f:fn81.frac,n:fn81.planes,sea:fn81.landOnly}));
  add('v100 dünya: 6 sn\'de ≥ 3 uçak, altın artar, deniz boş'+T,f1.n>=3&&f1.n<=6&&f1.f>f0+.03&&f1.sea===0,JSON.stringify({f0,f1}));
  await E(()=>fn81.fill(5));await w.waitForFunction(()=>fn81.phase==='close',null,{timeout:9000});await w.waitForSelector('#sk78 .vf100.on',{timeout:8000}).catch(()=>{});await W(150);const v0=await E(()=>({vf:!!document.querySelector('.vf100.on'),sh:!!fn81.shot}));await w.mouse.click(...px(cv[4]*.5,cv[5]*.5));await W(700);const v1=await E(()=>({sh:!!fn81.shot,tx:document.querySelector('.ht79f').classList.contains('on'),al:fn81.album,fit:(()=>{const e=document.querySelector('.ht79f'),r=e.getBoundingClientRect();const g=document.createRange();g.selectNodeContents(e.firstChild);const q=g.getBoundingClientRect();return q.top>=r.top-6&&q.bottom<=r.bottom+6})()}));
  add('v100 kapanış: vizör → dokun → fotoğraf çekilir, yazı krem şeritte'+T,v0.vf&&!v0.sh&&v1.sh&&v1.tx&&v1.fit&&v1.al.endsWith('5,6'),JSON.stringify({v0,v1}));
  const tp={n:0};for(let i=0;i<5;i++){await w.mouse.click(...px(cv[4]*(.3+.08*i),cv[5]*.35));await W(250);if(await E(()=>!!$('#cr81')))tp.n++}
  await E(()=>{notify62('Deneme','x','i')});await W(200);tp.bn=await E(()=>document.querySelectorAll('#bn .bn').length);
  await w.waitForSelector('#cr81',{timeout:14000}).catch(()=>{});await W(900);Object.assign(tp,await E(()=>{const c=$('#cr81');if(!c)return {cr:0};const v=c.querySelector('.crv81').getBoundingClientRect();return {cr:1,nt:!!$('#nt102'),bt:[...document.querySelectorAll('[data-cr81]')].map(b=>b.dataset.cr81).join(),over:Math.round(v.bottom-nt102t.scene().head*innerHeight),y:cr81.y}}));await W(900);tp.y2=await E(()=>window.cr81&&cr81.y);
  add('v102 jenerik kendiliğinden: dokunmak açmaz, bildirim çıkmaz; yazı gece göğünde, kedi ile Bobby\'nin üstünde akar'+T,tp.n===0&&tp.bn===0&&tp.cr===1&&tp.nt&&tp.bt==='fast,skip'&&tp.over<=4&&tp.y2>tp.y,JSON.stringify(tp));
  const cr=await E(()=>({d:[...document.querySelectorAll('#cr81 p')].some(p=>p.textContent.trim()==='—'),ph:document.querySelectorAll('#cr81 .ph100').length,g:/Serçe Limon|Lemon/.test(document.querySelector('#cr81').textContent)}));
  await E(()=>{SK78.stop();document.querySelector('#cr81').remove();end87(true)});await W(500);const dl=w.waitForEvent('download',{timeout:9000}).then(d=>d.suggestedFilename(),()=>'');if(tel)await E(()=>{Object.defineProperty(navigator,'canShare',{value:()=>false,configurable:true})});await w.click('[data-al100]');const fn=await dl;const en=await E(()=>{const c=document.querySelector('#en87');return {n:c.querySelectorAll('img,.lk87[data-en87="cr"]').length,nt:!!$('#nt102'),hd:[...c.querySelectorAll('button,.sm97')].every(e=>e.getBoundingClientRect().bottom<=nt102t.scene().head*innerHeight+4),of:c.scrollHeight-c.clientHeight,in:[...c.querySelectorAll('button,.ty87,.ph100')].every(e=>{const r=e.getBoundingClientRect();return r.top>=-2&&r.bottom<=innerHeight+2&&r.left>=-2&&r.right<=innerWidth+2})}});
  add('v100/v102 jenerik boş satırsız, fotoğrafsız, konuklu; son ekran gecenin üstünde sığar, kedi ile Bobby\'yi örtmez, albüm iner'+T,!cr.d&&cr.ph===0&&cr.g&&en.n===0&&en.nt&&en.hd&&en.of<=2&&en.in&&fn==='trading-idle-album.png',JSON.stringify({cr,en,fn}));
  await E(()=>{S.over=1;S.done=0;S.room81=0;S.fin81=4;save()});await w.reload();await W(3500);const rs=await E(()=>({on:SK78.on,st:window.fn81&&fn81.stage,fed:window.fn81&&fn81.fed,en:!!document.querySelector('#en87'),al:fn81.album}));await E(()=>{SK78.stop();S.fin81=6;S.done=0;save()});await w.reload();await w.waitForSelector('#en87 [data-al100]',{state:'attached',timeout:8000}).catch(()=>{});const r6=await E(()=>!!document.querySelector('#en87 [data-al100]')&&!!$('#nt102')&&!$('#cr81'));
  add('v100 yarıda kalan final aynı aşamadan sürer (albüm durur); kapanışta kalan son ekrana gelir'+T,rs.on===1&&rs.st===4&&rs.fed>=1.1e7&&!rs.en&&rs.al.startsWith('1')&&r6,JSON.stringify({rs,r6}));
  if(!tel){await E(()=>{const e=document.querySelector('#en87');if(e)e.remove();try{SK78.stop()}catch(_){}S.set.rm=1;applyRm();S.fin81=0;S.done=1;S.med79=1;fn81Start(false)});await W(1500);const a=await E(()=>fn81.st);await E(()=>fn81.go(5));await W(5200);const q=await E(()=>({n:fn81.planes,f:fn81.frac}));await E(()=>fn81.fill(5));await W(8000);const z=await E(()=>({ph:fn81.phase,sh:!!fn81.shot}));add('v100 hareket azaltılmış: uçak varışı mama bırakır, fotoğraf kendiliğinden çekilir',q.n>=1&&q.f>0&&z.ph==='close'&&z.sh,JSON.stringify({a,q,z}))}
  add('v100 sayfasında konsol hatası yok'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}}
 // v101: oda sonrası final animasyonları — pencere geçişi, evin taşması, eve dalış, canlı aile fotoğrafı, balkon
 if(SH()){for(const tel of [0,1]){const T=tel?' (telefon)':'';const w=await open(b,{q:'?nomenu',lang:'tr',ctx:tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms),E=(f,a)=>w.evaluate(f,a);
  await E(()=>{Object.assign(S,{fix:1,introDone:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,wi80:1,in76:1,dt80:2,hintOff:1,pr:3,rob:1,fu:1});ds79().intro=1;for(let i=0;i<20;i++)S.open[i]=1;for(let k=0;k<4;k++)S.co[k]=1;S.food=1;S.op79=3;econSync();ui();endGame()});
  await w.waitForFunction(()=>window.__fin&&fin83.ready,null,{timeout:45000}).catch(()=>{});
  const h=await E(()=>new Promise(r=>{const o=[],t0=performance.now();window.__finGo=1;const f=()=>{const c=SK78.on&&document.querySelector('#sk78 canvas');if(c){const q=c.getBoundingClientRect();o.push([Math.round(q.left),Math.round(q.top),Math.round(q.width/innerWidth*100),Math.round(q.height/innerHeight*100)])}if(o.length>=6||performance.now()-t0>12000)r(o);else requestAnimationFrame(f)};requestAnimationFrame(f)}));
  add('v101 pencere: sokak ilk kareden tam ekran (büyütülmüş kare yok)'+T,h.length>=6&&h.every(q=>Math.abs(q[0])<=2&&Math.abs(q[1])<=2&&Math.abs(q[2]-100)<=1&&Math.abs(q[3]-100)<=1),JSON.stringify(h));
  await W(3500);const s0=await E(()=>({b:fn81.burst,ph:document.querySelectorAll('#sk78 .sh100,#sk78 img').length,Q:fn81.Q,r:+($('#sk78 canvas').width/$('#sk78 canvas').getBoundingClientRect().width/(devicePixelRatio||1)).toFixed(2),lw:Math.round(fn81.W*fn81.Q)}));await E(()=>fn81.fill(1));await W(300);const s1=await E(()=>fn81.burst);
  add('v101/v102 sokak: ev dolunca bir kez taşar; köşede fotoğraf yok; ince piksel (mantıksal pikselin yarısı)'+T,!s0.b&&s1&&s0.ph===0&&s0.Q===2&&s0.r>=.99&&s0.lw>=(tel?800:1500),JSON.stringify({s0,s1}));
  // ekranın 16×9 küçük kopyası: ortalama parlaklık ve kareler arası fark (beyaz/siyah kare ve sıçrama yok)
  await E(()=>{window.__smp=(ms,stop)=>new Promise(r=>{const c=document.createElement('canvas');c.width=16;c.height=9;const t=c.getContext('2d',{willReadFrequently:true}),o=[],t0=performance.now();const f=()=>{const v=document.querySelector('#sk78 canvas');t.drawImage(v,0,0,16,9);const d=t.getImageData(0,0,16,9).data;let m=0;for(let i=0;i<576;i+=4)m+=(d[i]+d[i+1]+d[i+2])/3;o.push(Math.round(m/144));if(performance.now()-t0>ms||(stop&&stop()))r(o);else requestAnimationFrame(f)};requestAnimationFrame(f)})});
  await w.waitForFunction(()=>fn81.stage===3&&fn81.trn>=0,null,{timeout:9000}).catch(()=>{});const z=await E(()=>__smp(4000,()=>fn81.trn<0));
  await E(()=>fn81.go(5));await w.waitForFunction(()=>fn81.trn<0,null,{timeout:9000});await W(400);await E(()=>fn81.fill(5));await w.waitForFunction(()=>fn81.phase==='close',null,{timeout:9000});
  const d0=await E(()=>({dive:fn81.dive,tc:+fn81.tc.toFixed(2),n:fn81.family})),dv=await E(()=>__smp(5000,()=>fn81.tc>=0)),J=a=>Math.max(...a.slice(1).map((v,i)=>Math.abs(v-a[i])));
  add('v101 geçiş + dalış: beyaz/siyah kare ve ani parlama yok'+T,z.length>8&&dv.length>8&&Math.max(...z,...dv)<225&&J(z)<70&&J(dv)<70,JSON.stringify({z:[z.length,Math.min(...z),Math.max(...z),J(z)],d:[dv.length,Math.min(...dv),Math.max(...dv),J(dv)]}));
  await w.waitForSelector('#sk78 .vf100.on',{timeout:8000}).catch(()=>{});const d1=await E(()=>({vf:!!document.querySelector('.vf100.on'),tc:+fn81.tc.toFixed(2),sh:!!fn81.shot}));await w.waitForFunction(()=>fn81.shot,null,{timeout:6000}).catch(()=>{});const d2=await E(()=>!!fn81.shot);
  add('v101 kapanış: eve dalış (3 sn) → canlı aile, vizör, fotoğraf kendiliğinden'+T,d0.dive===1&&d0.tc<0&&d0.n>=20&&d1.vf&&d1.tc>=.95&&!d1.sh&&d2,JSON.stringify({d0,d1,d2}));
  await E(()=>{SK78.stop();S.done=1;S.med79=1;fn81Start(false)});await W(400);await E(()=>fn81.go(5));await W(4500);await E(()=>{fn81.skip()});await W(200);const k=await E(()=>({ph:fn81.phase,dive:fn81.dive,tc:fn81.tc}));
  await E(()=>{SK78.stop();S.set.rm=1;applyRm();fn81Start(false)});await W(1200);await E(()=>fn81.go(5));await W(3200);await E(()=>fn81.fill(5));await w.waitForFunction(()=>fn81.phase==='close',null,{timeout:9000}).catch(()=>{});const rm=await E(()=>({ph:fn81.phase,dive:fn81.dive}));
  add('v101 Atla ve hareket azaltmada dalış yok'+T,k.ph==='close'&&k.dive===0&&k.tc>=0&&rm.ph==='close'&&rm.dive===0,JSON.stringify({k,rm}));
  add('v101 sayfasında konsol hatası yok'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}}
 // v99 düzeltme turu: fiyat kuralı, göç/iade, tek eğitim, tur saati, geri düğmesi, düğme yazıları, yerleşim
 if(SH()){for(const tel of [0,1]){const T=tel?' (telefon)':'';const w=await open(b,{q:'?nomenu',lang:'tr',ctx:tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{resetAll();Object.assign(S,{fix:1,introDone:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,wi80:1,in76:1,dt80:2,hintOff:1});ds79().intro=1;SIL.steps.length=0;if(SIL.cur)silNext();for(let i=0;i<3;i++)S.open[i]=1;S.co[0]=1;S.cash=P('5K');G.ci=0;SH=SD=LH='';ready();ui()});await W(500);
  if(!tel){
   const r=await w.evaluate(()=>{const B=TREE.filter(n=>!n.tx),st=B.filter(n=>n.c.some((c,i)=>i&&c<=n.c[i-1])).map(n=>n.id),ch=B.filter(n=>n.q&&n.c[0]<tnode2(n.q).c[0]).map(n=>n.id);
    const K={t:S.tree,p:S.pati,td:S.td99,pm:S.pm99,pz:S.pz};S.tree={tc2:2,ks1:1,tc10:1};S.pati=5;S.pm99=0;S.td99=0;const d=pm99(),paid=tPaid(),keep=S.tree.tc2===2&&S.tree.tc10===1&&S.pati===5,again=pm99();S.pz=S.pz||{r:0};const back=respec(),after=S.pati,td=S.td99;Object.assign(S,{tree:K.t,pati:K.p,td99:K.td,pm99:K.pm,pz:K.pz});econSync();return {st,ch,tot:B.reduce((a,n)=>a+n.c.reduce((x,y)=>x+y),0),d,paid,keep,again,back,after,td,mem:[TREE.length]}});
   add('v99 Pati Ağacı: her seviye bir öncekinden pahalı, çocuk ebeveynden ucuz başlamaz',r.st.length===0&&r.ch.length===0,JSON.stringify(r));
   add('v99 göç: alınmış düğümler durur, Sıfırla ödenen Pati’yi iade eder (1+1+1+2=5)',r.keep&&r.paid===5&&r.back===5&&r.after===10&&r.td===0&&r.again===-1,JSON.stringify(r));
   const e=await w.evaluate(()=>{const o=LANG;const c=(n,i)=>i;LANG='en';const x={a:pcs(.078),b:pcs(-.05),p1:pa99(1),p2:pa99(2),t:en99('Now: +%10 · ★ +%30'),q:en99('50% off'),w:en99('Open · 1 Paws · 11 Paws')};LANG='tr';x.c=pcs(.078);x.d=pa99(1);LANG=o;return x});
   add('v99 EN yüzde ve Pati yazımı; TR değişmez',e.a==='+7.8%'&&e.b==='-5%'&&e.p1==='Buy for 1 Paw'&&e.p2==='Buy for 2 Paws'&&e.t==='Now: +10% · ★ +30%'&&e.q==='50% off'&&e.w==='Open · 1 Paw · 11 Paws'&&e.c==='+%7.8'&&e.d==='1 Pati ile al',JSON.stringify(e));
   const v=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));S.vt68=0;S.vt66=0;S.cl[0]=1;S.cv79=1;await W(1500);const o=!!document.querySelector('#vt68');S.vt68=1;return o});add('v99 eski Volatilite penceresi kendiliğinden açılmaz (tek eğitim)',!v,String(v))}
  // tur saati
  const h=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));G.ci=0;ready();start();await W(400);const a=G.gt;silFocus([{els:['#catc'],anchor:'#catc',t:'x',s:'y'}]);await W(150);const b=G.gt;await W(700);const c=G.gt;silNext();await W(400);return {st:G.st,run:a,stop:c-b,go:G.gt-c}});
  add('v99 eğitim açıkken tur saati durur, kapanınca sürer'+T,h.st==='active'&&h.run>.1&&h.stop<.02&&h.go>.1,JSON.stringify(h));
  // masaüstü tanıtımı (v108: kendiliğinden masaüstünde başlar): gerçek dokunma, tur saati bekler
  await w.evaluate(()=>{S.dt80=0;dt80Start()});await W(500);
  const bk=await w.evaluate(()=>{const e=document.querySelector('#bk79').getBoundingClientRect();return [e.left+e.width/2,e.top+e.height/2,G.st,G.gt]});await w.mouse.click(bk[0],bk[1]);await W(500);
  const dk=await w.evaluate(()=>({desk:deskOn79(),step:FC80.step&&FC80.step(),st:G.st,gt:G.gt}));add('v99 masaüstü tanıtımı: dokununca ilerler, tur saati bekler'+T,bk[2]==='active'&&dk.desk&&dk.step===1&&dk.st==='active'&&dk.gt-bk[3]<.05,JSON.stringify([bk,dk]));
  await w.evaluate(()=>{FC80.end(true);openApp79('trd')});await W(300);
  // balon, pul, etiketler, fiş
  await w.evaluate(()=>{if(G.st!=='active'){ready();start()}catSay66('Modem bu coine yetmiyor. Önceki coinlerin Wi-Fi\'sini yükselt, ping düşsün.')});await W(400);
  const mb=await w.evaluate(()=>{const e=document.querySelector('#main').getBoundingClientRect();return [e.left+e.width/2,e.top+e.height/2]});await w.mouse.click(...mb);await W(250);await w.evaluate(m=>{PX=m[0];PY=m[1]+20;notifyPL(7000n)},mb);await W(60);
  const k=await w.evaluate(()=>{const R=q=>{const e=typeof q==='string'?document.querySelector(q):q;return e?e.getBoundingClientRect():null},hit=(a,b)=>!!(a&&b&&a.width&&b.width&&a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1),m=R('#main'),pl=[...document.querySelectorAll('.pl')];
   const st=document.querySelector('#stage').getBoundingClientRect(),z=st.width/document.querySelector('#stage').offsetWidth,lab=s=>{const e=document.querySelector(s),c=getComputedStyle(e,'::before'),r=e.getBoundingClientRect(),h=parseFloat(c.height)*z,w=parseFloat(c.width)*z,t=r.top+parseFloat(c.top)*z,right=parseFloat(c.right)*z,left=parseFloat(c.left)*z,L=s.endsWith('.tl')?r.left+left:r.right-right-w;return {left:L,right:L+w,top:t,bottom:t+h,width:w}};
   const a=lab('.tstrip .tl'),b=lab('.tstrip .tr');return {bal:hit(R('#catsay66'),m),balV:!!R('#catsay66'),pl:pl.length,plh:pl.some(e=>hit(R(e),m)),gear:hit(b,R('#gs79')),back:hit(a,R('#bk79')),png:hit(b,R('#png79')),lab:[a,b].map(x=>[x.left,x.top,x.width].map(Math.round))}});
  add('v99 kedi balonu ve kazanç pulu Al/Sat düğmesini örtmez'+T,!k.bal&&k.balV&&k.pl>0&&!k.plh,JSON.stringify(k));add('v99 Süre/Değişim etiketleri dişli, geri ve ping ile çakışmaz'+T,!k.gear&&!k.back&&!k.png,JSON.stringify(k));
  await w.evaluate(()=>{G.gt=14.97});await W(900);
  const f=await w.evaluate(()=>{const a=document.querySelector('#receipt').getBoundingClientRect(),m=document.querySelector('#main').getBoundingClientRect();return {st:G.st,h:Math.round(a.height),over:a.left<m.right&&a.right>m.left?Math.round(a.bottom-m.top):-1}});add('v99 tur fişi Yeni tur düğmesini örtmez'+T,f.st==='done'&&f.h>40&&f.over<=0,JSON.stringify(f));
  // öğreten düğme + Wi-Fi n/8
  const g=await w.evaluate(()=>{const o={};G.ci=2;SH=SD=LH='';ready();ui();o.a=[document.querySelector('#mlab').textContent,document.querySelector('#main').disabled,!!document.querySelector('#ce79')];return o});
  await w.evaluate(()=>{const e=document.querySelector('#ce79');if(e)e.classList.remove('on')});await w.mouse.click(...mb);await W(300);
  Object.assign(g,await w.evaluate(()=>{const o={};S.pr=0;S.an[0]=8;S.cl[0]=4;S.an[1]=1;S.cl[1]=2;S.cash=P('30');G.ci=1;SH=SD=LH=SH68='';ready();ui();up68();o.b=[document.querySelector('#note').textContent,rd99(),document.querySelector('#main').disabled];o.wf=document.querySelector('#up68 [data-k="aup68"] small').textContent;return o}));
  g.ov=[];for(const l of ['en','tr'])for(const ci of [1,2]){await w.evaluate(([l,ci])=>{setLang(l,false);G.ci=ci;SH=SD=LH=SH68='';ready();ui();up68()},[l,ci]);await W(250);g.ov.push(...await w.evaluate(()=>[...document.querySelectorAll('#up68 .um68 b')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>LANG+':'+e.textContent)))}
  add('v108 Wi-Fi hiç alınmamış coinde de oyun başlar: "Wi-Fi gerekli" ve bağlantı penceresi yok'+T,!/Wi-Fi/.test(g.a[0])&&g.a[1]===false&&!g.a[2],JSON.stringify(g));
  add('v99 nakit yetmeyince oynanabilir coin söylenir; Wi-Fi kartı "9" (1/8 yok); adlar kırpılmaz'+T,/Oynayabileceğin: Pebble/.test(g.b[0])&&g.b[1]==='Önce para biriktir'&&g.b[2]&&/9/.test(g.wf)&&!/\/8/.test(g.wf)&&g.ov.length===0,JSON.stringify(g));
  // v108: masaya katalog kâğıdı düşmez
  const p=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),k=S.kat68;S.kat68=[1,0,0,0];v108.open('cat1');let n=0,sh=0;for(let i=0;i<25;i++){await W(100);if(document.querySelector('#dw68,.cat68'))n++;if(document.querySelector('.sh108'))sh++}const r={n,sh,k:S.kat68[1]};S.kat68=k;while(typeof FC80!=='undefined'&&FC80.on)FC80.end(true);return r});
  add('v108 yeni katalogda masaya kâğıt düşmez, parıltı görünür'+T,p.n===0&&p.sh>3&&p.k===1,JSON.stringify(p));
  if(tel){await w.evaluate(()=>{S.pr=1;S.patiT=40;S.pati=30;S.runs=[{r:0,pts:12}];PTAB='tree';openTree(true);notify62('Deneme','x','i')});await W(700);const n=await w.evaluate(()=>{const c=document.querySelector('#bn>*');if(!c)return null;const a=c.getBoundingClientRect(),h=[...document.querySelectorAll('#ptree .nd67,#ptree [data-ptab]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top}).length;return {h}});add('v99 telefonda ağaç bildirimi düğüm ve sekme örtmez',!!n&&n.h===0,JSON.stringify(n))}
  add('v99 konsol hatası yok'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}}
 // v103) mahalleden açılış, menü sahnesi, tek raflı mağaza, 5 yeni oyun + 5 yeni uygulama, dağ simgesi yok, fiyatlar, anahtarlar
 for(const tel of [0,1])if(SH()){const T=tel?' (telefon)':'',w=await open(b,{lang:'tr',ctx:tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);await W(1600);
  const m=await w.evaluate(()=>({cv:!!document.querySelector('#menu #mn103.on')}));await w.evaluate(()=>menuHide());await W(500);
  const o=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={on:op103.on,cast:op103.cast,m:!!document.querySelector('#mn103'),s:S.op103};op103.hold=1;op103.t=2.5;await W(250);o.c1=document.querySelector('.oc103').textContent;op103.t=17;await W(250);o.c2=document.querySelector('.oc103').textContent;const r=document.querySelector('.ob103').getBoundingClientRect(),st=document.querySelector('#op103').getBoundingClientRect();o.b=[Math.round(r.height),r.right<=st.right&&r.top>=st.top];op103.hold=0;return o});
  add('v103 yeni oyun mahallede açılır: hayvanlar, 5 kap, iki yazı, Atla düğmesi'+T,m.cv&&o.on&&!o.m&&o.s===1&&o.cast.n>=(tel?12:20)&&o.cast.bowls===5&&/her sabah dolardı/.test(o.c1)&&/birer birer boşaldı/.test(o.c2)&&o.b[0]>=44&&o.b[1],JSON.stringify([m,o]));
  await w.click('.ob103');await W(1200);const a=await w.evaluate(()=>({on:op103.on,el:!!document.querySelector('#op103'),sil:!!SIL.cur,fix:S.fix|0}));add('v103 Atla → odadaki aç kedi tanıtımı başlar'+T,!a.on&&!a.el&&a.sil&&!a.fix,JSON.stringify(a));
  await w.evaluate(()=>{Object.assign(S,{fix:1,introDone:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,vt66:1,wi80:1,in76:1,dt80:2,hintOff:1,op103:0,en:100});ds79().intro=1;for(let i=0;i<8;i++)S.open[i]=1;S.co=[1,1,0,0];S.cash=D(5e5);save()});await w.reload();await w.waitForFunction(()=>typeof PAUSED!=='undefined'&&PAUSED&&document.querySelector('#menu.on'));await W(900);await w.evaluate(()=>menuHide());await W(500);
  add('v103 eski kayıt açılışı görmez, menü sahnesi kapanınca kalkar'+T,await w.evaluate(()=>!op103.on&&!document.querySelector('#op103,#mn103')),'');await w.evaluate(()=>{SIL.steps.length=0;silNext();S.an=COINS.map(()=>8);goDesk79(0);openApp79('app')});await W(400);
  const s=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),q=x=>document.querySelector('#app79 '+x),n=()=>document.querySelectorAll('#app79 .ca103').length,o={n:n(),L:v103.list().length,he:!!q('.he103,[data-hb103],.r103'),dup:new Set(v103.list()).size===v103.list().length,tabs:document.querySelectorAll('#app79 .at81').length,g:v103.games().every(k=>q('.ca103[data-ar81="'+k+'"] canvas'))},b=q('.ab79');o.over=b.scrollWidth-b.clientWidth;o.cw=Math.round(q('.ca103>canvas').getBoundingClientRect().width/q('.ca103').getBoundingClientRect().width*100);
   const i=q('[data-sq103]');i.value='balkon';i.dispatchEvent(new Event('input',{bubbles:true}));await W(60);o.s=[n(),q('.ca103').dataset.ar81];i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));await W(60);q('[data-sd103="mgz"]').click();await W(80);o.d=[!!q('.dp103'),q('.dp103 h3').textContent,document.querySelectorAll('#app79 .dt103 li').length];return o});await w.keyboard.press('Escape');await W(80);s.back=await w.evaluate(()=>appOn79()==='app'&&!document.querySelector('#app79 .dp103'));
  add('v103 mağaza: oyun + uygulama tek listede, vitrin/nokta/puan yok, arama, ayrıntı sayfası; Esc rafa döner; taşma yok'+T,s.n===s.L&&s.n>=22&&!s.he&&s.dup&&!s.tabs&&s.g&&s.over<=1&&s.cw>5&&s.cw<45&&s.s[0]===1&&s.s[1]==='mgz'&&s.d[0]&&s.d[1]==='Balkon Zıplama'&&s.d[2]===3&&s.back,JSON.stringify(s));
  const NG=['mgu','mgb','mgz','mgm','mgf'],NA=['hsp','saa','rhb','bya','rdy'];await w.evaluate(()=>['mgu','hsp'].forEach(k=>document.querySelector('#app79 .ca103 [data-dl81="'+k+'"]').click()));await W(300);const pb=await w.evaluate(()=>parseFloat((document.querySelector('#app79 .ca103[data-ar81="mgu"] .pb81 s')||{style:{}}).style.width));await W(1700);
  const ins=await w.evaluate(()=>['mgu','hsp'].every(k=>has81(k)&&document.querySelector('#app79 .ca103 [data-op103="'+k+'"]')));add('v103 İndir → ilerleme çubuğu → Aç'+T,pb>0&&pb<100&&ins,JSON.stringify([pb,ins]));
  const g=await w.evaluate(async([NG])=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={};for(const k of NG){if(!has81(k))dk81().it.push({k,x:-1,y:-1,in:null});openApp79(k);await W(60);const how=document.querySelectorAll('#app79 .mw81 li').length;document.querySelector('#app79 [data-mo81="go"]').click();const t0=G.mg81.t;for(let i=0;i<9;i++){for(const K of ['ArrowLeft',' ','ArrowDown'])dispatchEvent(new KeyboardEvent('keydown',{key:K,bubbles:true}));await W(45);for(const K of ['ArrowLeft',' ','ArrowDown'])dispatchEvent(new KeyboardEvent('keyup',{key:K,bubbles:true}))}const c=G.mg81.cv.getContext('2d').getImageData(0,0,320,180).data,u=new Set();for(let i=0;i<c.length;i+=400)u.add(c[i]+','+c[i+1]+','+c[i+2]);
    o[k]=[how,G.mg81.t>t0||G.mg81.st==='over',u.size,!!document.querySelector('#app79 .mh81')];if(k==='mgz'){const R=G.mg81;if(R.st==='play'){R.y=-9999;R.end=.01;await W(150);o.over=R.st}}}return o},[NG]);
  add('v103 beş yeni oyun açılır, oynanır, çizilir; düşünce biter'+T,NG.every(k=>g[k][0]===3&&g[k][1]&&g[k][2]>5&&g[k][3])&&(!g.over||g.over==='over'),JSON.stringify(g));
  const u=await w.evaluate(async([NA])=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={},q=x=>document.querySelector('#app79 '+x);for(const k of NA)if(!has81(k))dk81().it.push({k,x:-1,y:-1,in:null});openApp79('hsp');for(const k of ['1','2','×','3','=','−','6','='])q('[data-hk103="'+k+'"]').click();o.h=[q('output b').textContent,q('.hr103 b').textContent];
   openApp79('saa');q('[data-sa103="k"]').click();await W(260);q('[data-sa103="k"]').click();o.s=[q('.sk103').textContent,/\d\d:\d\d/.test(q('.sd103').textContent)];openApp79('rhb');o.r=[document.querySelectorAll('#app79 .rh103 article').length,document.querySelectorAll('#app79 .rh103 article:not(.kp)').length,!/Kara Delik|Big Bang/.test(q('.rh103').textContent)];
   openApp79('rdy');const v0=S.set.mus;q('[data-rd103]').click();o.d=[v0!==S.set.mus];q('[data-rd103]').click();q('[data-rv103="mvol:2"]').click();o.d.push(S.set.mvol===2);openApp79('bya');await W(60);const r=q('.by103 canvas').getBoundingClientRect();return {...o,b:[r.left+r.width*.3,r.top+r.height*.3]}},[NA]);
  if(!tel){await w.mouse.move(...u.b);await w.mouse.down();await w.mouse.move(u.b[0]+90,u.b[1]+40,{steps:4});await w.mouse.up()}else await w.touchscreen.tap(...u.b);await W(80);
  const px=await w.evaluate(()=>{const n=[...S.v103.px[0]].filter(c=>c!=='.').length,f=(fotos79()||[]).length;document.querySelector('#app79 [data-bx103="g"]').click();return [n,(fotos79()||[]).length-f]});
  add('v103 yeni uygulamalar: Hesap Makinesi (12×3−6=30, +$40), Saat, Coin Rehberi (açılmayan coin adı gizli), Radyo ayarı değiştirir, Pati Boya çizer ve galeriye ekler'+T,u.h[0]==='30'&&u.h[1]==='+$40'&&u.s[0]!=='0:00,0'&&u.s[1]&&u.r.join()==='20,8,true'&&u.d.every(Boolean)&&px[0]>=(tel?1:4)&&px[1]===1,JSON.stringify([u,px]));
  const st=await w.evaluate(async()=>{G.st68='o';G.mod='s';renderMod();await new Promise(r=>setTimeout(r,120));const b=document.querySelector('#modal [data-set="mus"]'),v=S.set.mus,a=b.getAttribute('role')+b.getAttribute('aria-checked');b.click();await new Promise(r=>setTimeout(r,120));const c=document.querySelector('#modal [data-set="mus"]').getAttribute('aria-checked'),d=S.set.mus;S.set.mus=v;G.mod='';renderMod();return [a,c,v,d]});
  add('v103 ayarlarda aç/kapa düğmeleri gerçek anahtar (role=switch)'+T,/^switch(true|false)$/.test(st[0])&&st[0].slice(6)!==st[1]&&st[2]!==st[3],JSON.stringify(st));
  if(!tel){const src=require('fs').readFileSync(require('path').join(__dirname,'../../index.html'),'utf8');const e=await w.evaluate(()=>[OPN108,WFM79.join(),VLM.join(),[1,2,3].map(k=>levC(COINS[1],k)*10n/COINS[1].p).join(),ITEMP.map(cp).join(),SOFT.t0].map(String));add('v103/v108 dünya haritasında dağ simgesi yok; fiyat tabanı (kullanıcı tablosu)',!/RNG102/.test(src)&&e[0]==='1500'&&e[1]==='200,300,500,700,1100,1600,2400,4000'&&e[2]==='500,1200,2700,3500'&&e[3]==='50,100,200'&&e[4]==='24M,31T,28Qi,20Sp'&&e[5]==='900',JSON.stringify(e))}
  add('v103 konsol hatası yok'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // v104: katalog ve sağ panel — tek satır düzeni, gerçek tıklama, taşma, açılış, balon, bildirim
 if(SH()){for(const tel of [0,1]){const w=await open(b,{q:'?nomenu',lang:tel?'en':'tr',ctx:tel?{viewport:{width:844,height:390},hasTouch:true,isMobile:true}:{viewport:{width:1440,height:810}}}),nm=tel?'telefon EN':'masa TR';
  await w.evaluate(()=>{Object.assign(S,{fix:1,introDone:1,op103:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,vt66:1,wi80:1,in76:1,dt80:2,hintOff:1,wt79:3,rob:1,robOn:1,en:5,enT:Date.now(),auto:1,autoOn:0,al:2,tc:2,pr:1,kat68:[1,1,0,0],co:[1,1,0,0]});S.rev={rb:1,au:1,tc:1,spc:1};econSync();for(let i=0;i<10;i++){S.open[i]=1;S.cl[i]=3;S.an[i]=5}S.js=0b1100010011;S.ss=0b100001;S.cash=P('3.2Qi');G.ci=1;G.cat=0;SH=SD='';SH68='';ready();ui()});await w.waitForTimeout(500);
  const a=await w.evaluate(()=>{const bad=[],vis=e=>e.getBoundingClientRect().width>0;document.querySelectorAll('#sh104 b,#sh104 .b104,#up68 b,#up68 small,#list .cc78 b,#list .cc78 .pr72').forEach(e=>{if(vis(e)&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')bad.push(e.textContent.slice(0,20)+' '+e.scrollWidth+'>'+e.clientWidth)});
   document.querySelectorAll('#sh104 .rw104,#sh104 .hd104,#up68 .uc68').forEach(c=>{const r=c.getBoundingClientRect();c.querySelectorAll('b,small,.b104,.sw104,.ub68').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.right>r.right+.5||q.left<r.left-.5||q.bottom>r.bottom+.5||q.top<r.top-.5))bad.push('dışarı '+e.textContent.slice(0,16))});const t=c.querySelector('.mi104,.um68'),k=c.querySelector('.b104,.ub68');if(t&&k&&k.offsetTop<t.offsetTop+t.offsetHeight&&t.getBoundingClientRect().right>k.getBoundingClientRect().left+1)bad.push('binen '+t.textContent.slice(0,16))});
   const on=document.querySelector('#list .cc78.on'),of=document.querySelector('#list .cc78:not(.on)[data-i]');return {bad,sc:vis(document.querySelector('#shopc')),rows:[...document.querySelectorAll('#sh104 [data-k]')].map(e=>e.dataset.k).join(),bob:(document.querySelector('#sh104').textContent.match(/Bobby/g)||[]).length,ink:[getComputedStyle(on.querySelector('.t78 b')).color,getComputedStyle(of.querySelector('.t78 b')).color],st:document.querySelectorAll('#list .st78 i').length?[...document.querySelectorAll('#list .st78 i')].filter(vis).length:-1,tr:tl=>0,tx:document.querySelector('#sh104').textContent}});
  add('v104 '+nm+': katalog ve mağaza satırları taşmaz, birbirine binmez; eski kartlar gizli; Bobby bir kez; seçili coin gümüş plakada koyu yazı; yalnız kazanılan yıldız',a.bad.length===0&&!a.sc&&/^rb,rlup,rlev,en,bup,cpup,au,aup,spc,tc$/.test(a.rows)&&a.bob===1&&a.ink[0]==='rgb(16, 20, 42)'&&a.ink[1]==='rgb(245, 247, 250)'&&a.st===7&&(!tel||!/Seviye|Kaldıraç|Enerji|Kemik/.test(a.tx)),JSON.stringify(a));
  const hit=async q=>{await w.evaluate(q=>{const e=document.querySelector(q);e.scrollIntoView({block:'center'})},q);await w.waitForTimeout(120);if(tel)await w.tap(q);else await w.click(q);await w.waitForTimeout(150)};
  const g=()=>w.evaluate(()=>[S.robOn,S.rlv[G.cat],S.rl[G.cat],Math.round(S.en)>5?1:0,S.bl,S.bc,S.al,S.tcOn?1:0,S.autoOn]);const s0=await g();
  for(const q of ['#sh104 [data-a="rt"]','#sh104 [data-a="rlup"]','#sh104 [data-a="rlev"]','#sh104 .b104.fd','#sh104 [data-a="bup"]','#sh104 [data-a="cpup"]','#sh104 [data-a="aup"]','#sh104 [data-a="tct"]'])await hit(q);await w.waitForTimeout(900);const s1=await g();
  add('v104 '+nm+': mağaza düğmeleri gerçek dokunuşla çalışır (anahtar, seviye, kaldıraç, besle, kemik, kapasite, süre, kapsül)',s1[0]!==s0[0]&&s1[1]===s0[1]+1&&s1[2]===s0[2]+1&&s1[3]===1&&s1[4]===s0[4]+1&&s1[5]===s0[5]+1&&s1[6]===s0[6]+1&&s1[7]!==s0[7]&&w.errs.length===0,JSON.stringify({s0,s1})+w.errs.join());
  const c=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={};G.bq68.length=0;bp68();G.mod='s';renderMod();bq68('Deneme','bildirim','');await W(700);o.dur=document.querySelectorAll('#bn>*').length;G.mod='';renderMod();await W(900);o.cik=document.querySelectorAll('#bn>*').length;
   silFocus([{els:['#catc'],rects:['#list','#main'],anchor:'#catc',t:'Deneme',s:"BAŞLA'ya bas; fiyat dipteyken AL, tepedeyken SAT. Devam etmek için tıkla, sonra bir satır daha yazı"}]);await W(200);o.hit=hit99(document.querySelector('#sil .sb').getBoundingClientRect(),$('#main').getBoundingClientRect());silNext();
   S.pz=pzCalc(0);runSummary(S.pz);await W(100);const m=document.querySelector('#rsum .f-masa'),y=document.querySelector('#rsum .f-yaz').getBoundingClientRect(),R=m.getBoundingClientRect(),F=document.querySelector('#rsum .f-fis').getBoundingClientRect(),st=$('#rsum').getBoundingClientRect();o.fis=[+(R.height/st.height).toFixed(2),y.bottom>R.top&&y.bottom<R.bottom,F.top>=st.top-1];return o});
  add('v104 '+nm+': bildirim Ayarlar açıkken bekler; eğitim balonu Başla\'yı örtmez; fiş yazıcısı masada, masa ekranın altıda birinden ince',c.dur===0&&c.cik>0&&!c.hit&&c.fis[0]<.17&&c.fis[1]&&c.fis[2],JSON.stringify(c));await w.context().close()}
  {const c=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true}),p=await c.newPage(),s=await c.newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:4});await p.goto((process.env.TI_URL||'file://'+require('path').join(__dirname,'../../index.html'))+'?nomenu');await p.waitForTimeout(500);const v=await p.evaluate(()=>[$('#v62c').classList.contains('v79'),getComputedStyle($('#v62c .nx')).display,getComputedStyle($('#lcdT')).display]);
  add('v104 yavaş telefonda açılış: eski yazılar (Sonraki hedef, Zaman ×1) görünmez',v[0]&&v[1]==='none'&&v[2]==='none',JSON.stringify(v));await c.close()}}
 // v104 Bobby ayarı: seviyeler düzgün artar, 5 kaldıraç, boss'ta etkisi artar, kasa satırı bankayı açar
 if(SH()){const w=await open(b,{q:'?nomenu',lang:'tr',ctx:{viewport:{width:1440,height:810}}});
  const v=await w.evaluate(()=>{const N=2500,R=l=>{let s=0;for(let i=0;i<N;i++){const K=genK(3,VSEQ(3)[3],4,0),e=botPlan(K,ROBD[l-1],ROBF[l-1],errOf(3,l),BTM(l));let free=0;e.sort((a,b)=>a[0]-b[0]).forEach(([a,b])=>{if(a>=free){s+=ratioAt(K,b)/ratioAt(K,a)-1;free=b}})}return s/N};const a=Array.from({length:10},(_,i)=>R(i+1));
   return {a:a.map(x=>+x.toFixed(3)),k:a.slice(1).map((x,i)=>x/a[i]),mx:BMAXR.join(),boss:[1,2,4,8,16].map(x=>BLEV(4,x)).join(),nor:BLEV(3,16),pr:[1,2,3,4].map(i=>Number(rlcost(0,i))),gb:econ(0,{}).gB}});
  add('v104 Bobby: 10 seviyenin her biri kazancı ×1,08–×2,2 artırır (boş seviye yok); 5 kaldıraç (1x–16x), boss\'ta 1/2/2/3/3x; fiyatlar artar',v.k.every(x=>x>1.08&&x<2.2)&&v.mx==='5,5,5,5'&&v.boss==='1,2,2,3,3'&&v.nor===16&&v.pr.every((x,i,q)=>!i||x>q[i-1])&&v.gb===1,JSON.stringify(v));
  const old=await w.evaluate(()=>{Object.assign(S,{fix:1,introDone:1,op103:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,vt66:1,wi80:1,in76:1,dt80:2,hintOff:1,rob:1,robOn:1,en:50,kat68:[1,0,0,0]});for(let i=0;i<5;i++)S.open[i]=1;S.rl=[4,1,1,1];S.rlv=[10,1,1,1];S.cash=P('50M');S.bw=P('9M');if(!has81('bnk'))dk81().it.push({k:'bnk',x:-1,y:-1,in:null});save();return 1});await w.reload();await w.waitForTimeout(900);
  const o=await w.evaluate(()=>{SPQ.length=0;SPON=0;spotClear();spotNext=()=>{};G.ci=4;G.cat=0;SH='';ui();const l=S.rl[0];return {l,t:document.querySelector('#sh104 [data-k="rlev"]').textContent}});await w.evaluate(()=>document.querySelector('#sh104 [data-a="rlev"]').scrollIntoView({block:'center'}));await w.click('#sh104 [data-a="rlev"]');await w.waitForTimeout(200);
  const n=await w.evaluate(()=>[S.rl[0],document.querySelector('#sh104 [data-k="rlev"]').textContent]);await w.click('#v62c [data-w="bw"]');await w.waitForTimeout(300);const bk=await w.evaluate(()=>[G.app79,document.querySelector('#app79 [data-bt="out"]').className]);
  add('v104 Bobby: eski kayıt (8x) açılır, 16x satın alınır, boss\'ta gerçek kaldıraç yazar; para panelindeki Bobby satırı bankayı açar',o.l===4&&/8x, Boss 3x/.test(o.t)&&n[0]===5&&/16x, Boss 3x/.test(n[1])&&bk[0]==='bnk'&&/\bon\b/.test(bk[1])&&w.errs.length===0,JSON.stringify([o,n,bk,w.errs]));await w.context().close()}
 // v105: menü plakası solda, açılış yakın plandan pencere ışığına, Barlow, düz başlıklar, geniş harita katmanı
 for(const tel of [0,1])if(SH()){const T=tel?' (telefon)':'',ctx=tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1440,height:810}},w=await open(b,{q:'?x=1',lang:tel?'en':'tr',ctx});await w.waitForTimeout(700);
  const m=await w.evaluate(async()=>{await document.fonts.ready;const q=document.querySelector('#mwood').getBoundingClientRect(),t=document.querySelector('#mpanel .mm62 b'),tr=t.getBoundingClientRect(),p=document.querySelector('#mpanel .mbtn.pri');return {l:q.left/innerWidth,r:q.right/innerWidth,b:q.bottom<=innerHeight&&q.top>=0,t:tr.right<=q.right&&tr.height<parseFloat(getComputedStyle(t).fontSize)*1.4,sv:p.querySelectorAll('svg').length,v:document.querySelector('.mver67').textContent,f:document.fonts.check('600 16px Barlow'),ff:getComputedStyle(p).fontFamily}});
  add('v105 menü: plaka solda, sahne görünür, başlık tek satır, "Oyna"da ok yok, kısa sürüm yazısı, Barlow'+T,m.l>.02&&m.l<.12&&m.r<.62&&m.b&&m.t&&m.sv===0&&/^\S+ \d+$/.test(m.v)&&m.f&&/Barlow/.test(m.ff),JSON.stringify(m));
  await w.evaluate(()=>menuHide());await w.waitForFunction(()=>op103.on,null,{timeout:8000});
  const o=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),cv=document.querySelector('#op103 canvas'),px=(a,b)=>{const t=document.createElement('canvas');t.width=t.height=1;const y=t.getContext('2d',{willReadFrequently:true});y.drawImage(cv,Math.floor(cv.width/(cv.q||1)*a),Math.floor(cv.height/(cv.q||1)*b),1,1,0,0,1,1);return [...y.getImageData(0,0,1,1).data].slice(0,3)};op103.hold=1;op103.t=1;await W(250);const c1=1,z=op103.close.z;op103.t=op103.end-.02;await W(250);const e=[px(.2,.3),px(.5,.5),px(.8,.7)];op103.t=op103.end;op103.hold=0;await W(1600);return {c1,z,e,on:op103.on,el:!!document.querySelector('#op103'),sil:!!SIL.cur}});
  add('v105 açılış: kaba yakın plan, sonda ekran sıcak ışık olur, oda düz ışıktan açılır'+T,o.z>=2.5&&o.e.every(q=>q[0]>220&&q[1]>180&&q[2]>110&&q[2]<200)&&!o.on&&!o.el&&o.sil,JSON.stringify(o));
  const h=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),bal=getComputedStyle(document.querySelector('#sil .sb')).borderRadius;SIL.steps.length=0;silNext();Object.assign(S,{fix:1,introDone:1,op103:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,vt66:1,wi80:1,in76:1,dt80:2,hintOff:1,rob:1});for(let i=0;i<3;i++)S.open[i]=1;SH=SD='';ready();ui();await W(500);
   const q=[...document.querySelectorAll('#ch73,.uh68,#pgh68 b')].filter(e=>e.offsetWidth).map(e=>{const c=getComputedStyle(e);return [e.textContent.trim(),c.textTransform,c.letterSpacing]});G.mod='s';renderMod();await W(200);const sw=[...document.querySelectorAll('#modal .it>button')].filter(b=>/^(ON|OFF|AÇIK|KAPALI)$/.test(b.textContent.trim()));const r=[bal,q,sw.length,sw.filter(b=>!b.classList.contains('tg103')).length];G.mod='';renderMod();return r});
  add('v105 başlıklar düz yazı, balon piksel köşeli, ayar anahtarları iki dilde de anahtar'+T,h[0]==='0px'&&h[1].length>=2&&h[1].every(q=>q[1]==='none'&&(q[2]==='normal'||q[2]==='0px')&&q[0]!==q[0].toUpperCase())&&h[2]>=5&&h[3]===0,JSON.stringify(h));
  if(!tel){const z=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),un=async(f,n)=>{for(let i=0;i<n*10&&!f();i++)await W(100)};fn81Start();await W(400);fn81.go(4);await un(()=>fn81.wide&&fn81.trn<0,25);await W(400);const zw=fn81.wide;fn81.go(5);await W(150);const n=fn81.zoomPlan;await un(()=>fn81.trn<0,12);const st=fn81.stage;return {zw,n,st,lg:fn81.longest}});
   add('v105 final: Avrupa → dünya arasında geniş harita katmanı, geçiş biter',z.zw&&z.st===5&&z.n&&z.n.n===2,JSON.stringify(z))}
  add('v105 konsol temiz'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // v106: hikâyeli açılış, el yazısı başlıklar, "1. Katalog", banka yeşili para, liste mağaza ve yapay zeka görünümü yasakları
 for(const tel of [0,1])if(SH()){const T=tel?' (telefon)':'',ctx=tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1440,height:810}},w=await open(b,{q:'?x=1',lang:tel?'en':'tr',ctx});await w.waitForTimeout(700);
  const m=await w.evaluate(async()=>{await document.fonts.ready;const p=document.querySelector('#mwood').getBoundingClientRect(),c=document.querySelector('#mpanel .mi62'),r=c.getBoundingClientRect(),t=document.querySelector('#mpanel .mm62 b');return {ff:getComputedStyle(t).fontFamily,bg:getComputedStyle(c).backgroundImage+getComputedStyle(c).backgroundColor,sit:Math.abs(r.bottom-p.top)<14,top:r.top>=0,in:t.getBoundingClientRect().right<p.right}});
  add('v106 menü: el yazısı ad plakaya sığar, kedi kutusuz, plakanın üstünde oturur'+T,/Caveat79/.test(m.ff)&&m.bg==='nonergba(0, 0, 0, 0)'&&m.sit&&m.top&&m.in,JSON.stringify(m));
  await w.evaluate(()=>menuHide());await w.waitForFunction(()=>op103.on,null,{timeout:8000});
  const o=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),q=[];op103.hold=1;let ov=0;for(let t=.5;t<op103.end-1;t+=1){op103.t=t;await W(45);const e=document.querySelector('.oc103'),x=e.hidden?'':e.textContent;if(x&&q[q.length-1]!==x)q.push(x);const s=e.querySelector('span');if(s&&(s.scrollWidth>innerWidth||e.getBoundingClientRect().bottom>document.querySelector('#op103').getBoundingClientRect().bottom+1))ov++}const ff=getComputedStyle(document.querySelector('.oc103')).fontFamily,n=new Set(q).size,end=op103.end;op103.t=2;op103.hold=0;await W(80);const t0=op103.t;document.querySelector('#op103 canvas').dispatchEvent(new MouseEvent('click',{bubbles:true}));document.querySelector('#op103').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));await W(700);const d=op103.t-t0;op103.skip();await W(900);return {n,ff,end,ov,d,on:op103.on}});
  add('v106 açılış: 35–50 sn, 9 yazılı hikâye el yazısıyla, taşma yok, Atla çalışır'+T,o.n===9&&/Caveat79/.test(o.ff)&&o.end>=35&&o.end<=50&&o.ov===0&&!o.on,JSON.stringify(o));
  add('v106 açılış ve menü konsolu temiz'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 for(const tel of [0,1])if(SH()){const T=tel?' (telefon)':'',ctx=tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1600,height:900}},lang=tel?'en':'tr',w=await open(b,{q:'?nomenu',lang,ctx});
  await w.evaluate(()=>{Object.assign(S,{fix:1,introDone:1,op103:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,vt66:1,wi80:1,in76:1,dt80:2,hintOff:1,wt79:3,en:60,rob:1,spc:1,enT:Date.now(),pr:1,pati:40,patiT:60,js:7,ss:1});ds79().intro=1;for(let i=0;i<8;i++){S.open[i]=1;S.cl[i]=3;S.an[i]=5}S.kat68=[1,1,0,0];S.co=[1,1,0,0];S.cash=P('128.4M');S.bw=P('9M');S.rw=P('2M');S.rev={rb:1,au:1,tc:1,spc:1};S.rl=[3,2,1,1];S.rlv=[10,4,1,1];save()});await w.reload();await w.waitForTimeout(1300);await w.evaluate(()=>document.fonts.ready);
  // yasaklı izler: her pencerede aynı denetim
  const a=await w.evaluate(()=>{const g=e=>getComputedStyle(e),q=s=>document.querySelector(s),hs=[...document.querySelectorAll('.uh68,#right #pgh68 b,#list .th72 .tt72 b')].filter(e=>e.offsetWidth).map(e=>/Caveat79/.test(g(e).fontFamily)&&g(e).fontWeight==='700'),th=[...document.querySelectorAll('#list .th72')],c=q('#v62c .cv .n')||q('#v62c .cv span');
   return {hs,t:th.map(e=>e.querySelector('.tt72 b').textContent),s:th.map(e=>e.querySelector('.tt72 small').textContent),img:th.some(e=>e.querySelector('img,.kn75,.pg75')),ov:th.some(h=>{const a=h.querySelector('.tt72 b').getBoundingClientRect(),b=h.querySelector('.st72').getBoundingClientRect();return a.right>b.left+1||h.querySelector('.tt72 small').getBoundingClientRect().bottom>h.getBoundingClientRect().bottom+1}),ch:q('#ch73')&&q('#ch73').offsetWidth,mf:g(c).fontFamily,ok:document.fonts.check('600 40px Para106'),bi:g(q('#v62c')).backgroundImage,bc:g(q('#v62c')).backgroundColor,w:q('#v62c .cv').scrollWidth<=q('#v62c .cv').clientWidth+1,boss:g(q('#list .bs78')).backgroundColor,st:[S.kat68.join(),S.shop67,S.pr,S.open.slice(0,9).join(''),[...document.querySelectorAll('.uh68,#right #pgh68 b')].map(e=>e.offsetWidth).join()]}});
  add('v106 katalog başlığı "1. Katalog", altında boss adı; numara kutusu, simge, parçalı çubuk yok; yıldızla çakışmaz'+T,a.t.join()===(lang==='en'?'Catalog 1,Catalog 2':'1. Katalog,2. Katalog')&&a.s.join()==='Meteor,Magnetar'&&!a.img&&!a.ov&&!a.ch&&a.boss==='rgba(0, 0, 0, 0)',JSON.stringify(a));
  add('v106 panel başlıkları el yazısı; para düz banka yeşilinde ayrı rakam yazısıyla, sığar'+T,a.hs.length>=4&&a.hs.every(Boolean)&&/^"?Para106/.test(a.mf)&&a.ok&&a.bi==='none'&&a.bc==='rgb(18, 51, 42)'&&a.w,JSON.stringify([a.hs,a.mf,a.bi,a.bc,a.w]));
  const scr={};const see=async(k,f,ms)=>{await w.evaluate(f);await w.waitForTimeout(ms||700);scr[k]=await w.evaluate(BAN)};
  await see('oyun',()=>{SH=SD='';ready();ui()});await see('magaza',()=>openApp79('app'));
  const s=await w.evaluate(()=>{const c=[...document.querySelectorAll('#app79 .ca103')],r=c.map(e=>e.getBoundingClientRect()),g=getComputedStyle(c[0]);return {bg:g.backgroundImage+g.backgroundColor,rad:g.borderRadius,line:parseFloat(g.borderBottomWidth),cols:new Set(r.map(x=>Math.round(x.left))).size,q:c.filter(e=>(e.querySelector('.qt106')||{}).textContent).length,n:c.length,btn:c.every(e=>e.querySelector('.ad81 button,.ad81 .pb81')),cut:c.some(e=>{const a=e.querySelector('.ci103').getBoundingClientRect(),b=e.querySelector('.ad81').getBoundingClientRect();return a.right>b.left+1}),h:Math.round(r[0].height)}});
  add('v106 Uygulamalar: çizgiyle ayrılan 2 sütun liste, kutusuz, el yazısı komşu sözü, düğme sağda'+T,s.bg==='nonergba(0, 0, 0, 0)'&&s.rad==='0px'&&s.line>=.5&&s.cols===2&&s.q>=s.n-2&&s.btn&&!s.cut,JSON.stringify(s));
  await see('ayrinti',()=>document.querySelector('#app79 [data-sd103]').click());await see('basarim',()=>openApp79('ach'));await see('masaustu',()=>goDesk79(1));await see('onay',()=>cf77());await see('ayar',()=>{document.querySelectorAll('#cf77').forEach(e=>e.remove());G.mod='s';renderMod()});
  await see('prestij',()=>{G.mod='';renderMod();openTree(true,'tree')},900);const h=await w.evaluate(()=>/Caveat79/.test(getComputedStyle(document.querySelector('#ptree .sign65')).fontFamily));
  const bad=Object.entries(scr).filter(([,v])=>v.length);add('v106 yasak listesi: numara kutusu, hap, kaydırma noktası, " · ", oklu düğme, sol şerit, büyük harfli etiket, Inter yok (8 ekran)'+T,h&&!bad.length&&Object.keys(scr).length===8,JSON.stringify(bad).slice(0,700));
  add('v106 konsol temiz'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // v107: mama kabı cömert, tur fişi, bildirimler, mektuplara cevap, hava, defter, rehber, başarım açıklaması, dükkân parası
 for(const tel of [0,1])if(SH()){const T=tel?' (telefon)':'',ctx=tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1600,height:900}},lang=tel?'en':'tr',w=await open(b,{q:'?nomenu',lang,ctx}),W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{Object.assign(S,{fix:1,introDone:1,op103:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,vt66:1,wi80:1,in76:1,dt80:2,hintOff:1,pr:1,pati:40,patiT:60,rob:1});S.en=6000;S.enT=Date.now();S.kat68=[1,1,0,0];S.rev={rb:1,au:1,tc:1,spc:1};S.set.tip=0;ds79().intro=1;for(let i=0;i<8;i++)S.open[i]=1;S.co=[1,1,0,0];S.cash=D(40);S.bw=D(1000);S.js=7;S.ss=1;S.cos.shop=1;S.bp=6;S.tree.ks1=0;ui()});
  // hızlı sürükle, kabın biraz yanına bırak: yine dökülür; fare ekrandan çıksa da sürer
  await W(900);
  if(!tel){const p=await w.evaluate(()=>{const a=document.querySelector('#foodw').getBoundingClientRect(),o=document.querySelector('#bowl').getBoundingClientRect();BOWL.fill=0;CAT.eatUntil=0;return [a.left+a.width/2,a.top+a.height/2,o.left-14,o.top-40]});
   await w.mouse.move(p[0],p[1]);await w.mouse.down();await w.mouse.move(p[2],p[3],{steps:4});await w.mouse.up();await W(300);const a=await w.evaluate(()=>!!G.drink||[G.drag,PX,PY,!!ph69.BAG69.b,overBowl(PX,PY),$('#spot').className,document.elementFromPoint(PX,PY).id].join());await w.evaluate(()=>document.dispatchEvent(new PointerEvent('pointerleave',{bubbles:true,pointerType:'mouse'})));await w.mouse.move(2,2);await W(4300);
   const z=await w.evaluate(()=>[!!G.drink,BOWL.fill>.5,!!(ph69.BAG69.b)]);add('v107 mama: hızlıca kabın yanına bırakılınca dökülür, fare uzaklaşınca kesilmez',a===true&&!z[0]&&z[1]&&!z[2],JSON.stringify([p,a,z]))}
  // işlemsiz tur: tek cümle + halkalar; fiş halkayı ve düğmeyi örtmez, kırpılmaz
  const rc=async(pre)=>{await w.evaluate(pre);await W(1200);return w.evaluate(()=>{const e=document.querySelector('#receipt'),r=e.getBoundingClientRect(),q=document.querySelector('#rcpt').getBoundingClientRect(),m=document.querySelector('#main').getBoundingClientRect(),d=G.ac98&&G.ac98.a.d,c=document.querySelector('#cv').getBoundingClientRect(),k=c.width/SW,sp=COINS[G.ci].pf,Lx=26,R=SW-(TEL?136:84),T=TEL?178:128,B=SH2-(TEL?222:148),P=d?[[d.a,d.ra],[d.z,d.rz]].map(([t,x])=>[c.left+(Lx+(R-Lx)*t/15)*k,c.top+(B-(sp*x-G.y0)/(G.y1-G.y0)*(B-T))*k]):[];
   return {t:e.innerText.replace(/\s+/g,' '),ff:getComputedStyle(e.querySelector('h3')).fontFamily,nt:(e.querySelector('.nt107')||{}).textContent||'',cut:r.bottom>q.bottom+1||r.right>q.right+6,btn:r.left<m.right&&r.right>m.left&&r.bottom>m.top+1,ring:P.some(([x,y])=>x>r.left-2&&x<r.right+2&&y>r.top-2&&y<r.bottom+2),P:P.length}})};
  const a=await rc(()=>{S.v107={};S.rob=0;SH=SD='';ready();start();G.gt=14.98});
  add('v107 işlemsiz tur: nedenini tek cümleyle söyler, en iyi alış/satış halkaları açık kalır'+T,/Caveat79/.test(a.ff)&&(tel?/You never pressed Buy/:/Al'a basmadığın için/).test(a.nt)&&a.P===2&&!a.ring&&!a.cut&&!a.btn&&!/ · /.test(a.t),JSON.stringify(a));
  const c=await rc(()=>{S.rob=1;SH=SD='';ready();start();G.pl=30000n;G.trn=1;G.bn=2;G.bpl=-10000n;G.pt=null;G.gt=14.98});
  add('v107 tur fişi: Bobby satırlarıyla da kırpılmaz, düğmeyi örtmez, " · " yok'+T,!c.cut&&!c.btn&&!/ · /.test(c.t)&&c.t.length>8,JSON.stringify(c));
  // bildirim düz levha, bağırmaz
  const n=await w.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));G.bq68=[];G.bo68=0;document.querySelectorAll('#bn .bn').forEach(e=>e.remove());bq68('SÜPER JACKPOT','Pebble','s');await W(150);const e=document.querySelector('#bn .bn'),g=e&&getComputedStyle(e);return e&&{t:e.textContent,bg:g.backgroundColor,r:g.borderRadius,p:pzRows67({r:0,base:8,cb:1,stars:{j:1,s:0,pj:1,ps:0},ach:['liq'],achP:1,tot:11}).map(x=>x[0])}});
  add('v107 bildirim koyu düz levha; bildirim ve koşu fişi satırları büyük harfle bağırmaz'+T,!!n&&/Süper jackpot/.test(n.t)&&n.bg==='rgb(11, 19, 34)'&&parseFloat(n.r)<=6&&n.p.length>=4&&n.p.every(x=>x!==x.toUpperCase()),JSON.stringify(n));
  const app=async k=>{await w.evaluate(k=>{dk81().got[k]=1;if(!item81(k)){const c=firstFree81();dk81().it.push({k,x:c.x,y:c.y})}openApp79(k)},k);await W(700)};
  const OV=()=>{const s=document.querySelector('#app79'),r=s.getBoundingClientRect();return [...s.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&(q.right>r.right+1||q.left<r.left-1)}).map(e=>e.className||e.tagName).slice(0,4)};
  // posta: mektup açık gelir, gerçek tıkla cevap, yenilemede durur; haberler tek satır
  await app('mail');await w.evaluate(()=>{const e=[...document.querySelectorAll('#app79 [data-ml]')].find(x=>x.dataset.ml==='l1')||document.querySelector('#app79 [data-ml]:not([data-ml^="nw"])');e.click()});await W(200);
  const m0=await w.evaluate(()=>{const b=[...document.querySelectorAll('#app79 [data-rp107]')];return {n:b.length,nw:document.querySelectorAll('#app79 [data-ml^="nw"]').length,one:document.querySelectorAll('#app79 [data-ml^="n"]').length,ff:getComputedStyle(document.querySelector('#app79 .lt107')).fontFamily,id:G.ml79o}});
  if(m0.n)await(tel?w.tap('#app79 [data-rp107="1"]'):w.click('#app79 [data-rp107="1"]'));await W(200);const m1=await w.evaluate(()=>({an:document.querySelectorAll('#app79 .an107 .lt107').length,left:document.querySelectorAll('#app79 [data-rp107]').length,sv:JSON.parse(localStorage.getItem('trading-idle-save')).v107.rp}));const mo=await w.evaluate(OV);
  add('v107 Posta: el yazısı mektup, iki cevaptan biri seçilir, karşılığı yazılır ve kaydedilir; borsa haberleri en çok tek satır'+T,m0.n===2&&m0.nw<=1&&m0.one===m0.nw&&/Caveat79/.test(m0.ff)&&m1.an===1&&m1.left===0&&m1.sv[m0.id]===1&&!mo.length,JSON.stringify([m0,m1,mo]));
  // hava
  await app('wx');const x=await w.evaluate(async()=>{const c=document.querySelector('#app79 .wx107>canvas'),h=()=>H98([...c.getContext('2d').getImageData(0,0,c.width,c.height).data].join());const h0=c&&h();await new Promise(r=>setTimeout(r,900));return {c:!!c,li:document.querySelectorAll('#app79 .wx107 li').length,t:document.querySelector('#app79 .wx107').innerText,w:c&&c.width}});const xo=await w.evaluate(OV);
  add('v107 Hava Durumu: geniş pencere görünümü, kedinin sözü, sonraki 5 hava; çeviri tam'+T,x.c&&x.li===5&&x.w===240&&(tel?!/[ğışİ]| ve /.test(x.t):/dk sonra/.test(x.t))&&!xo.length,JSON.stringify([x,xo]));
  // defter: işlemler çizilir, eski kayıtta boş
  await w.evaluate(()=>{sv107().tr=[]});await app('dft');const d=await w.evaluate(async()=>{const e=document.querySelector('#app79 .df107'),q=()=>document.querySelectorAll('#app79 .w107 svg g path,#app79 .w107 svg path[stroke="#1C7348"],#app79 .w107 svg path[stroke="#B2353B"]').length,a=q();sv107().tr=[5,-3,12,8];DFT79.draw(document.querySelector('#app79 .df107').parentElement);return {a,b:q(),z:/\+\$0/.test(document.querySelector('#app79 .df107').innerText)}});
  add('v107 Defter: son işlemler çizgiyle çizilir, işlem yokken boş; sıfırın önünde artı yok'+T,d.a===0&&d.b===4&&!d.z,JSON.stringify(d));
  // rehber + başarımlar + banka
  await app('rhb');const h=await w.evaluate(()=>{const s=[...document.querySelectorAll('#app79 .rh103 section')];return {s:s.length,a:document.querySelectorAll('#app79 .rh103 article').length,l:s.every(e=>parseFloat(getComputedStyle(e).borderLeftWidth)===0),ff:/Caveat79/.test(getComputedStyle(s[0].querySelector('h4')).fontFamily),st:document.querySelectorAll('#app79 .ys103.on').length}});const ho=await w.evaluate(OV);
  add('v107 Coin Rehberi: dört el yazısı başlıklı liste, 20 coin, şeritsiz; yıldızlar kayıtla aynı'+T,h.s===4&&h.a===20&&h.l&&h.ff&&h.st===4&&!ho.length,JSON.stringify([h,ho]));
  await app('ach');const w0=await w.evaluate(()=>document.querySelector('#app79 .wh107').textContent);await(tel?w.tap('#app79 .ac79[data-ac] .md79'):w.click('#app79 .ac79[data-ac] .md79'));await W(150);const ac=await w.evaluate(()=>({w:document.querySelector('#app79 .wh107').textContent,on:document.querySelectorAll('#app79 .on107').length,n:document.querySelectorAll('#app79 .ac79').length,fs:Math.min(...[...document.querySelectorAll('#app79 .ac79 .tx79 b')].map(e=>e.getBoundingClientRect().height)),bn:G.bq68.length}));
  add('v107 Başarımlar: karta dokununca ne istediği yazar, 16 kart'+T,ac.w!==w0&&ac.w.length>12&&ac.on===1&&ac.n===16,JSON.stringify([w0,ac]));
  await app('bnk');const bk=await w.evaluate(()=>document.querySelector('#app79 .bw107').textContent);add('v107 Bobby Bankası: kumbaranın yettiği işlem sayısını yazar'+T,/\d/.test(bk)||/bin|thousand/.test(bk),bk);
  // dükkân: geçen para puan; "Yok" kartında çizim
  await w.evaluate(()=>{CTAB='cat';openApp79('shp')});await W(400);const k=await w.evaluate(()=>{const e=document.querySelector('#ptree');return {b:(e.querySelector('.bp107 b')||{}).textContent||'',pa:/40/.test((e.querySelector('.pc-h')||{}).textContent),none:!!e.querySelector('.ps-none'),img:e.querySelector('.ps-it img')&&e.querySelector('.ps-it img').naturalWidth>20,s:(e.querySelector('.ds107')||{}).textContent||'',ff:/Caveat79/.test(getComputedStyle(e.querySelector('.tt107')).fontFamily)}});
  add('v107 Pati Dükkânı: puanı gösterir (Pati değil), boş kart yok, sayaç yerine cümle, el yazısı başlık'+T,/^6 (puan|points)$/.test(k.b.trim())&&!k.pa&&!k.none&&k.img&&k.s.length>10&&k.ff,JSON.stringify(k));
  await w.evaluate(()=>closeTree());
  // eski kayıt: v107 alanı yokken ve bozukken açılır
  const old=await w.evaluate(()=>{const j=JSON.parse(localStorage.getItem('trading-idle-save'));window.__ns94=1;delete j.v107;localStorage.setItem('trading-idle-save',JSON.stringify(j));return String(j.cash)});await w.reload();await W(900);const ol=await w.evaluate(()=>[JSON.stringify(sv107()),String(S.cash),S.fix]);
  add('v107 eski kayıt (alan yok) varsayılanla açılır, para aynı'+T,/"tr":\[\]/.test(ol[0])&&ol[1].replace(/n$/,'')===old.replace(/n$/,'')&&ol[2]===1,JSON.stringify([ol,old]));
  add('v107 konsol temiz'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // v108: Otomasyon Merkezi uygulaması (mağazadan indir, atölye, ad, coin, kasa, maaş günü, defter, şalter), hava sesi aralığı, ×1,5 eşik, eski kayıt
 for(const tel of [0,1])if(SH()){const T=tel?' (telefon EN)':'',lang=tel?'en':'tr';const w=await open(b,{q:'?nomenu',lang,ctx:tel?{viewport:{width:844,height:390},isMobile:true,hasTouch:true}:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms),E=(f,a)=>w.evaluate(f,a);
  /* v107 kaydı gibi: fr108 / v108 alanı ve masaüstünde oto simgesi yok, Otomasyon Merkezi satın alınmış */
  await E(()=>{Object.assign(S,{fix:1,introDone:1,op103:1,cat66:1,shopOn:1,shop67:1,shopIntro:1,cv79:1,vt68:1,vt66:1,wi80:1,in76:1,dt80:2,hintOff:1,wt79:3,en:6000,rob:1,enT:Date.now(),pr:1,pati:40,patiT:60});ds79().intro=1;for(let i=0;i<8;i++){S.open[i]=1;S.cl[i]=3;S.an[i]=5}S.kat68=[1,1,0,0];S.co=[1,1,0,0];S.cash=P('99B');S.bw=P('9M');S.rw=P('5M');S.spc=1;S.js=7;S.ss=1;S.cos.shop=1;S.rev={rb:1,au:1,tc:1,spc:1};S.set.tip=0;S.rci=7;S.rb=[{ci:7,a:4,v:2}];
   dk81().it=dk81().it.filter(i=>i.k!=='oto');delete S.fr108;delete S.v108;save();window.__ns94=1;const j=JSON.parse(localStorage.getItem('trading-idle-save'));window.__no=!('fr108' in j)&&!('v108' in j)});
  const no=await E(()=>window.__no);await w.reload();await W(1300);
  const o=await E(()=>({no:[S.fr108,S.v108&&S.v108.log.length,S.v108&&S.v108.nm.length],oto:!!item81('oto'),rw:String(S.rw)===String(P('5M')),rb:S.rb.length,nm:v108.name(0),cash:String(S.cash)===String(P('99B'))}));
  add('v108 eski kayıt: yeni alanlar varsayılanla gelir, satın alınmış Otomasyon Merkezi masaüstüne konur, kasa ve robotlar aynen'+T,no&&o.no.every(x=>!x)&&o.oto&&o.rw&&o.rb===1&&o.cash&&o.nm===(tel?'Bolt':'Vida'),JSON.stringify(o));
  // mağazadan indirme: gerçek tıklama
  await E(()=>{S.spc=0;S.rb=[];S.rw=0n;S.cash=P('99B');dk81().it=dk81().it.filter(i=>i.k!=='oto');v108.sync();goDesk79(0);openApp79('app');ui()});await W(500);
  const hit=async s=>{const e=w.locator(s).first();await e.scrollIntoViewIfNeeded();if(tel)await e.tap();else await e.click()};
  const s0=await E(()=>{const c=[...document.querySelectorAll('#app79 .ca103')],q=document.querySelector('#app79 [data-dl81="oto"]');return {first:c[0]&&c[0].dataset.ar81,t:q&&q.textContent,cash:String(S.cash),price:cp(SPCP),desk:!!item81('oto')}});
  await hit('#app79 [data-dl81="oto"]');await W(300);const s1=await E(()=>({spc:S.spc,paid:String(P('99B')-S.cash)===String(SPCP),dl:!!DL81.oto}));
  for(let i=0;i<60;i++){if(await E(()=>!DL81.oto&&has81('oto')))break;await W(150)}
  const s2=await E(()=>{const c0=String(S.cash);dl81('oto');const r={has:has81('oto'),again:String(S.cash)===c0};S.co[1]=0;S.spc=0;v108.sync();APX79.app.r();const l=document.querySelector('#app79 .ca103[data-ar81="oto"]');r.lock=(l||{}).textContent||'';r.btn=!!(l&&l.querySelector('[data-dl81]'));S.co[1]=1;S.spc=1;v108.sync();return r});
  add('v108 Uygulamalar\'da Otomasyon Merkezi ilk sırada, fiyatı düğmede; indirince tam o kadar ödenir, masaüstüne gelir, ikinci kez ödenmez; 2. Katalogdan önce düğme yerine açıklama'+T,s0.first==='oto'&&s0.t.includes(s0.price)&&!s0.desk&&s1.spc===1&&s1.paid&&s2.has&&s2.again&&!s2.btn&&(tel?/Catalog 2/:/2\. Katalog/).test(s2.lock),JSON.stringify([s0,s1,s2]));
  // atölye: sandık → robot
  await E(()=>openApp79('oto'));await W(700);
  const px=()=>E(()=>{const c=document.querySelector('#app79 .rm108 canvas'),y=document.createElement('canvas');y.width=c.width;y.height=c.height;const q=y.getContext('2d',{willReadFrequently:true});q.drawImage(c,0,0);const d=q.getImageData(0,0,c.width,c.height).data;let h=0;const u=new Set();for(let i=0;i<d.length;i+=4*7){const v=d[i]<<16|d[i+1]<<8|d[i+2];u.add(v);h=(h*31+v)%1000000007}return {w:c.width,h:c.height,n:u.size,k:h}});
  const p0=await px(),c0=await E(()=>S.cash.toString());await hit('#app79 [data-ds108="0"]');await hit('#app79 [data-r108="radd"]');await W(tel?2300:2300);
  const a1=await E(c0=>({n:S.rb.length,paid:String(BigInt(c0)-S.cash)===String(RSLOT[0]),plate:document.querySelector('#app79 [data-ds108="0"]').textContent}),c0);const p1=await px();
  add('v108 atölye: sahne çizilir, sandığa dokununca açma düğmesi, robot tam sandık fiyatıyla gelir ve masada adı yazar'+T,p0.w>200&&p0.h>80&&p0.n>=24&&p1.k!==p0.k&&a1.n===1&&a1.paid&&(tel?/Bolt/:/Vida/).test(a1.plate),JSON.stringify([p0,p1,a1]));
  // ad (gerçek klavye), coin okları
  await hit('#app79 [data-r108="nm"]');await W(150);await w.keyboard.press('Control+A');await w.keyboard.type('Paslı  <b>ustam');await w.keyboard.press('Enter');await W(200);
  const nm=await E(()=>({nm:v108.name(0),h:document.querySelector('#app79 .l108 h3').textContent,inj:!!document.querySelector('#app79 .l108 h3 b'),desk:deskOn79()}));
  const k0=await E(()=>S.rb[0].ci);await hit('#app79 [data-r108="cm"]');await W(150);const k1=await E(()=>S.rb[0].ci);
  add('v108 robotun adı klavyeyle değişir (en çok 10 harf, HTML işlenmez); coin okları robotun coinini değiştirir'+T,nm.nm.length<=10&&nm.nm.startsWith('Paslı <b>')&&nm.h===nm.nm&&!nm.inj&&k1===k0-1,JSON.stringify([nm,k0,k1]));
  // kasa: koy / geri al toplamı korur; maaş günü; boş kasa
  const m0=await E(()=>String(S.cash+S.rw));await hit('#app79 [data-r108="koy"]');await W(120);const m1=await E(()=>({t:String(S.cash+S.rw),rw:String(S.rw),ten:String(v108.tot()*10n),bs:v108.bs(0),sl:v108.sleep()}));await hit('#app79 [data-r108="al"]');await W(120);const m2=await E(()=>({t:String(S.cash+S.rw),rw:String(S.rw),sl:v108.sleep()}));
  add('v108 kasa: "10 işlemlik koy" tam 10 işlemlik para koyar, "Geri al" boşaltır, toplam para değişmez; kasa boşken robotlar uyur'+T,m1.t===m0&&m1.rw===m1.ten&&!m1.sl&&m2.t===m0&&m2.rw==='0'&&m2.sl,JSON.stringify([m0,m1,m2]));
  const g=await E(async()=>{const Z=ms=>new Promise(r=>setTimeout(r,ms)),V=v108.sv(),tk=v108.tot(),run=async(pay,pl)=>{V.pay=pay;S.rw=tk*50n;RBT[0]={ci:S.rb[0].ci,tl:[{open:false}],tr:null,pl};const c=S.cash,w0=S.rw;try{robEnd(0,RBT[0])}catch(e){return {err:e.message}}return {w:String(S.rw/tk),c:String(S.cash+S.rw-c-w0)}};V.log=[];V.sum={};
   const off=await run(0,P('3M')),on=await run(1,-P('1M'));V.pay=0;await Z(50);v108.DO.dft();const d=document.querySelector('#app79 .vd108'),r={off,on,log:V.log.length,rows:d?d.querySelectorAll('section:nth-of-type(2) li').length:0,tx:d?d.textContent:'',up:!!(d&&d.querySelector('i.up')),dn:!!(d&&d.querySelector('i.dn'))};return r});
  const ban0=await E(BAN);await hit('#app79 [data-r108="kapa"]');await W(120);
  add('v108 maaş günü: kapalıyken kasaya dokunmaz, açıkken 20 işlemlik bırakıp fazlasını oyuncuya verir (toplam aynı); vardiya defteri iki turu yazar ve kapanır'+T,g.off.w==='50'&&g.on.w==='20'&&g.off.c==='0'&&g.on.c==='0'&&g.log===2&&g.rows===2&&g.up&&g.dn&&!(await E(()=>!!document.querySelector('#app79 .vd108'))),JSON.stringify(g).slice(0,500));
  await hit('#app79 [data-lv108]');await W(100);const lv=await E(()=>({on:S.rbOn,ar:document.querySelector('#app79 .lv108').getAttribute('aria-checked'),bs:v108.bs(0)}));await hit('#app79 [data-lv108]');await W(100);lv.back=await E(()=>S.rbOn!==0);
  const lay=await E(()=>{const Q=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetWidth),R=e=>e.getBoundingClientRect(),el=document.querySelector('#app79 .ot108'),B=Q('#app79 .ot108 button').map(e=>[e.dataset.r108||e.className,Math.round(R(e).width),Math.round(R(e).height)]),cut=Q('#app79 .ot108 .b104,#app79 .ot108 h3,#app79 .ot108 .ds108 b,#app79 .ot108 .ln108').filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.textContent),tx=el.innerText;return {min:Math.min(...B.filter(b=>!/ds108/.test(b[0])).map(b=>b[2])),cut,hz:el.scrollWidth-el.clientWidth,tr:tx.match(/[ığşçöüİĞŞÇÖÜ]/g)||[],desks:Q('#app79 .ds108').length}});
  add('v108 şalter robotları durdurur/başlatır; düğmeler dokunulacak boyda, yazı kırpılmaz, yana taşma yok'+(tel?', İngilizcede Türkçe harf kalmaz':'')+T,lv.on===0&&lv.ar==='false'&&lv.back&&lay.desks===4&&lay.min>=(tel?26:26)&&!lay.cut.length&&lay.hz<=0&&(!tel||lay.tr.filter(c=>c!=='ı').length===0),JSON.stringify([lv,lay]));
  const ban1=await E(BAN);await E(()=>openApp79('app'));await W(300);await hit('#app79 [data-sd103="oto"]');await W(300);const ban2=await E(BAN);
  add('v108 yasak listesi: atölye, vardiya defteri ve mağaza sayfası şablon izi taşımaz'+T,!ban0.length&&!ban1.length&&!ban2.length,JSON.stringify([ban0,ban1,ban2]).slice(0,500));
  // para paneli, masaüstündeki simge, ×1,5 eşik, hava sesi
  const z=await E(async()=>{const Z=ms=>new Promise(r=>setTimeout(r,ms));closeApp79();goDesk79(0);await Z(200);const r={ic:!!document.querySelector('#dsk79 [data-it81="oto"]')};const E0={};r.u=COINS.every(c=>needU(0,c.i,E0)*2n===c.p*3n);r.f=[0,1,2,3].map(k=>String(needF(k,E0)*2n===itemP(k)*3n)+needF(k,E0).toString().length).join();r.f4=String(needF(3,E0));
   S.set.snd=true;sxCtx();const A=v108.amb,keep=[A.nx,A.n],real=SX.ctx,out=SX.out;const st=[];let now=1e7;A.nx=0;const hid=Object.getOwnPropertyDescriptor(Document.prototype,'hidden');
   if(real){try{await real.resume()}catch(e){}}r.st=real&&real.state;const o0={amb:S.set.amb,snd:S.set.snd};S.set.snd=true;S.set.amb=undefined;for(let i=0;i<7200;i+=2){now+=2000;const k=v108.ambNow(now);if(k)st.push(now)}const gp=st.slice(1).map((t,i)=>(t-st[i])/1000);r.n=st.length;r.first=st.length?(st[0]-1e7)/1000:0;r.min=Math.min(...gp);r.max=Math.max(...gp);r.avg=Math.round(gp.reduce((a,b)=>a+b,0)/gp.length);S.set.amb=0;let q=0;for(let i=0;i<900;i++){now+=2000;if(v108.ambNow(now))q++}r.off=q;S.set.amb=o0.amb;S.set.snd=o0.snd;A.nx=performance.now()+6e4;return r});
  add('v108 eşik: sıradaki coin ve su/süt/ton balığı için fiyatın tam 1,5 katı kâr, Altın Mama\'da eşik yok; masaüstünde simge'+T,z.ic&&z.u&&/^true\d+,true\d+,true\d+,false1$/.test(z.f)&&z.f4==='0',JSON.stringify(z));
  add('v108 hava sesi: ortalama iki dakikada bir (en az 90, en çok 152 sn ara), ayar kapalıyken hiç çalmaz'+T,z.st==='running'&&z.n>=45&&z.n<=80&&z.min>=90&&z.max<=153&&z.avg>=108&&z.avg<=132&&z.off===0,JSON.stringify(z));
  add('v108 konsol hatası yok'+T,w.errs.length===0,w.errs.slice(0,3).join(' | '));await w.context().close()}
 // 4) ekran boyutları x dil: taşma + çevrilmemiş metin + ekran görüntüsü
 const VP=[['1440x900',{viewport:{width:1440,height:900}}],['1024x640',{viewport:{width:1024,height:640}}],['844x390',{viewport:{width:844,height:390},isMobile:true,hasTouch:true}],['667x375',{viewport:{width:667,height:375},isMobile:true,hasTouch:true}]];
 for(const [n,ctx] of (process.env.QUICK?[]:VP))for(const lang of ['tr','en']){
  if(!SH())continue;const q=await open(b,{ctx,lang,q:'?nomenu'});const tag=n+'-'+lang;
  await q.screenshot({path:DIR+'/smoke_'+tag+'_menu.png'});
  await q.evaluate(()=>menuHide());await q.waitForTimeout(500);
  await q.evaluate(()=>{S.fix=1;S.cash=D(200000);S.rob=1;S.open[0]=1;S.open[1]=1;S.open[2]=1;S.spc=1;save();ui()});await q.waitForTimeout(600);
  await q.screenshot({path:DIR+'/smoke_'+tag+'_main.png'});
  const o1=await q.evaluate(OVF);add('Taşma ana ekran '+tag,o1.length===0,o1.join(' ; '));
  const o1b=await q.evaluate(()=>{const bad=[];document.querySelectorAll('#right .sc,#list .tk,#list .cc72').forEach(c=>{const cr=c.getBoundingClientRect();if(!cr.width)return;c.querySelectorAll('button,.go,.mx,.pbtn').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;if(r.left<cr.left-.5||r.right>cr.right+.5||r.top<cr.top-.5||r.bottom>cr.bottom+.5)bad.push((c.className+' > '+(e.className||e.tagName)).slice(0,60)+' '+Math.round(r.right-cr.right))})});return bad});
  add('Kart dışına taşan düğme yok '+tag,o1b.length===0,o1b.slice(0,4).join(' ; '));
  await q.evaluate(()=>{v108.sync();openApp79('oto')});await q.waitForTimeout(500);await q.screenshot({path:DIR+'/smoke_'+tag+'_auto.png'});
  const o2=await q.evaluate(OVF);add('Taşma otomasyon '+tag,o2.length===0,o2.join(' ; '));
  await q.evaluate(()=>{closeApp79();openApp79('trd');G.mod='s';renderMod()});await q.waitForTimeout(400);await q.screenshot({path:DIR+'/smoke_'+tag+'_settings.png'});
  const o3=await q.evaluate(OVF);add('Taşma ayarlar '+tag,o3.length===0,o3.join(' ; '));
  if(lang==='en'&&n==='1440x900'){const txt=await q.evaluate(()=>document.body.innerText.split('\n').filter(s=>/[çğıöşüÇĞİÖŞÜ]/.test(s.replace('Türkçe',''))).slice(0,25));add('EN: Türkçe karakterli kalan metin (ayarlar açık)',txt.length===0,txt.join(' | '))}
  add('Konsol hatası '+tag,q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 await b.close();
 // v66: para + prestij uçtan uca denetim (ayrı süreç)
 if(SH()){let out='';try{out=require('child_process').execFileSync('node',[require('path').join(__dirname,'para-prestij.js')],{encoding:'utf8',timeout:240000})}catch(e){out=String(e.stdout||e.message)}
  const m=out.match(/ÖZET (\d+)\/(\d+)/);add('Para + prestij denetimi (para-prestij.js)',!!m&&m[1]===m[2],m?m[0]:out.slice(-300))}
 // v70: müzik çevrimdışı denetim (ayrı süreç, QUICK'te atlanır)
 if(!process.env.QUICK&&SH()){let out='',code=0;try{out=require('child_process').execFileSync('node',[require('path').join(__dirname,'muzik70.js')],{encoding:'utf8',timeout:600000})}catch(e){out=String(e.stdout||e.message);code=1}
  add('v70 müzik denetimi (muzik70.js)',code===0&&!/✗/.test(out),out.split('\n').filter(x=>/✗/.test(x)).join(' ; ')||((out.match(/✓/g)||[]).length+' kontrol'))}
 if(!process.env.QUICK&&SH()){let out='',code=0;try{out=require('child_process').execFileSync('node',[require('path').join(__dirname,'muzik81.js')],{encoding:'utf8',timeout:600000})}catch(e){out=String(e.stdout||e.message);code=1}
  add('v81e final müzikleri denetimi (muzik81.js)',code===0&&!/✗/.test(out),out.split('\n').filter(x=>/✗/.test(x)).join(' ; ')||((out.match(/✓/g)||[]).length+' kontrol'))}
 const f=R.filter(x=>!x[1]);console.log('\nÖZET: '+(R.length-f.length)+'/'+R.length+' geçti; kalan: '+f.length);f.forEach(x=>console.log(' - '+x[0]+' :: '+x[2]));
})();
