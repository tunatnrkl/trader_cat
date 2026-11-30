// Kullanım: node smoke.js   (tek komut: testler + konsol hataları + kayıt/eski kayıt/ses + TR/EN taşma taraması + ekran görüntüleri)
const {chromium,open,play,DIR}=require('./lib');
const R=[];const add=(n,ok,d)=>{R.push([n,ok,d||'']);console.log((ok?'GEÇTİ ':'KALDI ')+n+(d?' :: '+d:''))};
const OVF=()=>{const o=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')return;
 if(e.tagName==='CANVAS'||e.children.length||!e.childNodes.length)return;if(!/\S/.test(e.textContent))return;
 if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0&&!e.classList.contains('info')&&!['scroll','auto'].includes(cs.overflowX))o.push((e.id?'#'+e.id:e.tagName+'.'+String(e.className).slice(0,25))+' '+e.scrollWidth+'>'+e.clientWidth+' "'+e.textContent.trim().slice(0,30)+'"')});
 return o.slice(0,15)};
const TR=/[çğıöşüÇĞİÖŞÜ]/;
(async()=>{const b=await chromium.launch();
 // 1) yükleme + testler
 let p=await open(b,{});add('Sayfa yüklenirken konsol hatası yok',p.errs.length===0,p.errs.join(' | '));
 const t=await p.evaluate(()=>{const o={};for(const f of ['runTradeTests','runBobbyTests','runBobbyE2E']){try{o[f]=window[f]().ok}catch(e){o[f]='EXC '+e.message}}try{const r=runRobotE2E(16,1);o.runRobotE2E=r&&r['Formül doğru']&&r['Tur toplamı = nakit değişimi']}catch(e){o.runRobotE2E='EXC '+e.message}return o});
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
 // 3b) v60 prestij: mama satırı → besleme → Pati → ağaç → yeni koşu; eski (v49) kayıt dönüşümü
 {const q=await open(b,{q:'?nomenu'});
  const r1=await q.evaluate(()=>{S.fix=1;S.shopOn=1;for(let i=0;i<5;i++)S.open[i]=1;S.cash=D(5e6);S.stp=needF(S.pr,E);S.rs={};ui();const fu=S.fu===1&&!!document.querySelector('#list [data-food="1"]');
   buyFood(document.querySelector('#list .fbuy'));const bought=S.food===1;foodFed();return {fu,bought,pz:!!S.pz,pati:S.pati,pr:S.pr}});
  await q.waitForTimeout(2300);
  const r2=await q.evaluate(()=>{const tree=!!document.querySelector('#ptree.on [data-tn="t1"]');TRSEL='t1';openTree(true);document.querySelector('#ptree [data-tbuy]').click();const t1=S.tree.t1===1&&E.gP>1;
   document.querySelector('#ptree [data-tgo]').click();return {tree,t1,pr:S.pr,open:S.open.filter(Boolean).length,co:S.co.join(''),cash:String(S.cash),g:E.g,need:String(stageNeed())}});
  add('Prestij: mama açılır, alınır, beslenince Pati verilir',r1.fu&&r1.bought&&r1.pz&&r1.pati===6,JSON.stringify(r1));
  add('Prestij: Pati Ağacı açılır, düğüm alınır, yeni koşu başlar',r2.tree&&r2.t1&&r2.pr===1&&r2.open===1&&r2.g>1.14&&r2.need!=='null',JSON.stringify(r2));
  await q.reload();await q.waitForTimeout(1000);
  const r3=await q.evaluate(()=>({pr:S.pr,t1:S.tree.t1,pati:S.pati,v:S.v}));add('Prestij kayıtta korunuyor',r3.pr===1&&r3.t1===1&&r3.v===50,JSON.stringify(r3));
  add('Prestij akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 {const old=JSON.stringify({v:49,cash:'5600000000000n',lc:'5600000000000n',tot:'9000000000000n',stp:'0n',fix:1,shopOn:1,open:[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],co:[1,1,0,0],cl:Array(20).fill(1),ll:Array(20).fill(1),rob:1,rlv:[10,3,1,1],rl:[5,2,1,1],rb:[],hist:[],set:{mk:1,lb:1,snd:0,mus:0},rev:{}});
  const q=await open(b,{q:'?nomenu',save:old});
  const r=await q.evaluate(()=>({pr:S.pr,pati:S.pati,v:S.v,cash:String(S.cash),rl:S.rl.join(','),zen:String(COINS[6].p)}));
  add('Eski kayıt (v49): koşu ve Pati verilir, para yeni fiyatlara ölçeklenir',r.pr===1&&r.pati===5&&r.v===50&&BigInt(r.cash)<5600000000000n&&r.rl==='3,2,1,1',JSON.stringify(r));
  add('Eski kayıt dönüşümünde konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 3c) v61 Pati Dükkanı: aç, al, giy, sticker yerleştir; yenileme ve yeni koşuda korunur; tema/oda uygulanır
 {const q=await open(b,{q:'?nomenu'});
  const r1=await q.evaluate(()=>{S.fix=1;S.shopOn=1;S.pr=1;S.patiT=30;S.pati=30;econSync();openTree(true,'shop');document.querySelector('#ptree [data-shopopen]').click();const open=S.cos.shop===1&&!!document.querySelector('#pdukkan');
   const buy=id=>{CTAB=cosOf(id).c;openTree(true);const x=document.querySelector('#ptree [data-cbuy="'+id+'"]');x&&x.click()};buy('ktac');buy('dfular');buy('baltin');buy('tnane');buy('rorman');buy('sroket');
   return {open,pati:S.pati,eq:JSON.stringify(S.cos.eq),stk:S.cos.stk.length,th:document.documentElement.dataset.th,bg:document.documentElement.dataset.bg,sticker:!!document.querySelector('#stkl .stk'),edit:document.documentElement.classList.contains('stkedit')}});
  add('Dükkan: açılır, eşya alınır ve giyilir, sticker yerleşir, tema/oda uygulanır',r1.open&&r1.pati===30-2-9-2-7-2-2-2&&r1.eq.includes('ktac')&&r1.eq.includes('dfular')&&r1.eq.includes('baltin')&&r1.stk===1&&r1.th==='tnane'&&r1.bg==='rorman'&&r1.sticker&&r1.edit,JSON.stringify(r1));
  await q.evaluate(()=>{stkEdit(false);save()});await q.reload();await q.waitForTimeout(1000);
  const r2=await q.evaluate(()=>({eq:S.cos.eq.cat,stk:S.cos.stk.length,th:document.documentElement.dataset.th,dk:!!document.querySelector('#pdukkan')}));
  add('Dükkan: yenilemede kozmetik korunur',r2.eq==='ktac'&&r2.stk===1&&r2.th==='tnane'&&r2.dk,JSON.stringify(r2));
  const r3=await q.evaluate(()=>{S.pz={r:1,base:7,ach:[],tot:7,ms:0,coins:10};newRun();return {pr:S.pr,eq:S.cos.eq.cat,own:Object.keys(S.cos.own).length,shop:S.cos.shop}});
  add('Dükkan: yeni koşuda kozmetik korunur',r3.pr===2&&r3.eq==='ktac'&&r3.own===6&&r3.shop===1,JSON.stringify(r3));
  add('Dükkan akışında konsol hatası yok',q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 // 4) ekran boyutları x dil: taşma + çevrilmemiş metin + ekran görüntüsü
 const VP=[['1440x900',{viewport:{width:1440,height:900}}],['1024x640',{viewport:{width:1024,height:640}}],['844x390',{viewport:{width:844,height:390},isMobile:true,hasTouch:true}],['667x375',{viewport:{width:667,height:375},isMobile:true,hasTouch:true}]];
 for(const [n,ctx] of (process.env.QUICK?[]:VP))for(const lang of ['tr','en']){
  const q=await open(b,{ctx,lang,q:'?nomenu'});const tag=n+'-'+lang;
  await q.screenshot({path:DIR+'/smoke_'+tag+'_menu.png'});
  await q.evaluate(()=>menuHide());await q.waitForTimeout(500);
  await q.evaluate(()=>{S.fix=1;S.cash=D(200000);S.rob=1;S.open[0]=1;S.open[1]=1;S.open[2]=1;S.spc=1;save();ui()});await q.waitForTimeout(600);
  await q.screenshot({path:DIR+'/smoke_'+tag+'_main.png'});
  const o1=await q.evaluate(OVF);add('Taşma ana ekran '+tag,o1.length===0,o1.join(' ; '));
  await q.evaluate(()=>{setView&&setView('auto')});await q.waitForTimeout(500);await q.screenshot({path:DIR+'/smoke_'+tag+'_auto.png'});
  const o2=await q.evaluate(OVF);add('Taşma otomasyon '+tag,o2.length===0,o2.join(' ; '));
  await q.evaluate(()=>{setView('main');G.mod='s';renderMod()});await q.waitForTimeout(400);await q.screenshot({path:DIR+'/smoke_'+tag+'_settings.png'});
  const o3=await q.evaluate(OVF);add('Taşma ayarlar '+tag,o3.length===0,o3.join(' ; '));
  if(lang==='en'&&n==='1440x900'){const txt=await q.evaluate(()=>document.body.innerText.split('\n').filter(s=>/[çğıöşüÇĞİÖŞÜ]/.test(s.replace('Türkçe',''))).slice(0,25));add('EN: Türkçe karakterli kalan metin (ayarlar açık)',txt.length===0,txt.join(' | '))}
  add('Konsol hatası '+tag,q.errs.length===0,q.errs.slice(0,3).join(' | '));await q.context().close()}
 await b.close();
 const f=R.filter(x=>!x[1]);console.log('\nÖZET: '+(R.length-f.length)+'/'+R.length+' geçti; kalan: '+f.length);f.forEach(x=>console.log(' - '+x[0]+' :: '+x[2]));
})();
