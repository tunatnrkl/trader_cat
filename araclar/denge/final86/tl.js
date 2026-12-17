const {open,chromium}=require(__dirname+'/../../qa/lib.js');
(async()=>{const b=await chromium.launch();const out={};
 for(const mode of ['yok','hizli']){const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});const W=ms=>w.waitForTimeout(ms);
  await w.evaluate(()=>{S.fix=1;S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui();endGame()});await W(3000);await w.evaluate(()=>{window.__finGo=1});
  for(let i=0;i<100;i++){await W(100);if(await w.evaluate(()=>window.fn81&&fn81.stage===1&&!fn81.intro))break}
  const mv=async()=>{if(mode==='hizli'){for(let i=0;i<5;i++){await w.mouse.move(400+Math.random()*800,350+Math.random()*350,{steps:3});await W(40)}}else await W(200)};
  let t0=Date.now();while(await w.evaluate(()=>fn81.stage)===1&&Date.now()-t0<60000)await mv();out[mode+'_sokak']=(Date.now()-t0)/1000;
  await w.evaluate(()=>fn81.go(5));await W(1500);t0=Date.now();while(!(await w.evaluate(()=>fn81.dny))&&Date.now()-t0<120000){if(mode==='hizli'){for(let i=0;i<5;i++){await w.mouse.move(800+(Math.random()-.5)*300,454+(Math.random()-.5)*300,{steps:3});await W(40)}}else await W(300)}
  out[mode+'_dunya']=(Date.now()-t0)/1000;out[mode+'_ms']=await w.evaluate(()=>[+fn81.ms.toFixed(2),+fn81.longest.toFixed(1)]);await w.context().close()}
 console.log(JSON.stringify(out));await b.close()})();
