const {open,chromium}=require(__dirname+'/../../qa/lib.js');const fs=require('fs');
(async()=>{const b=await chromium.launch();const w=await open(b,{q:'?nomenu',ctx:{viewport:{width:1600,height:900}}});
 await w.evaluate(()=>{S.fix=1;S.pr=3;S.cat66=1;S.shop67=1;for(let i=0;i<20;i++)S.open[i]=1;S.fu=1;S.food=1;S.op79=3;econSync();ui();endGame()});
 for(let i=0;i<60;i++){await w.waitForTimeout(200);if(await w.evaluate(()=>FIN83.ready))break}
 const d=await w.evaluate(()=>{const c=FIN83.c,[W,H]=FIN83.k.split('x').map(Number),S3=c.S3,GW=Math.ceil(W/2),GH=Math.ceil(H/2),L3=[];for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)L3.push(S3.water(i*2+1,j*2+1)?0:1);
  const C82={lon:28.976,lat:41.044},hx=W/2+(C82.lon-S3.V.cx)*S3.V.ppd,hy=H/2-(C82.lat-S3.V.cy)*S3.V.ppd*1.32;
  return {W,H,GW,GH,L3:L3.join(''),sq:S3.squares.map(s=>[s.x,s.y]),fe:S3.ferries.map(f=>[f.ax,f.ay,f.bx,f.by]),EU:{GW:c.EU.GW,GH:c.EU.GH,LN:Array.from(c.EU.LN).join(''),ist:c.EU.ist},home:[hx,hy],V:S3.V}});
 fs.writeFileSync(__dirname+'/masks.json',JSON.stringify(d));console.log(d.W,d.H,d.GW,d.GH,d.L3.split('').filter(x=>x==='1').length,d.sq.length,d.fe.length,d.EU.GW,d.EU.GH,d.home);await b.close()})();
