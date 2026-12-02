/* v62-maket: oyunun gerçek sprite kodundan birebir kopya (index.html v61). Yalnız maket içindir. */
const OL='#1A1420';
const MAT={g:['#FFD45E','#F2A33A','#C0712A'],t:['#9FE0D2','#5FB3A6','#3C8076'],b:['#A9C0F0','#6E8FD0','#4A659E'],c:['#E8A486','#C47A5A','#8E5238'],
 r:['#FF8A8D','#E5484D','#A83236'],n:['#C48A5E','#A06A42','#6B4128'],d:['#A06A42','#6B4128','#4A2A18'],s:['#6E80A3','#3F5478','#2B3A55'],
 w:['#F4EBDD','#E8D5A8','#BFA878'],e:['#8BE8B4','#4CD08A','#2E8F5E'],f:['#B7C0D4','#8F9BB8','#5E6C8E'],k:['#3A3248',OL,OL],z:['#4A4458','#2E2A38','#1A1420']};
function Grid(w,h){this.w=w;this.h=h;this.a=Array.from({length:h},()=>Array(w).fill(null))}
Grid.prototype={
 px(x,y,m){x=Math.floor(x);y=Math.floor(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.a[y][x]=m;return this},
 rect(x,y,w,h,m){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.px(x+i,y+j,m);return this},
 ell(cx,cy,rx,ry,m){for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1)this.px(x,y,m)}return this},
 tri(x1,y1,x2,y2,x3,y3,m){const mn=Math.min(x1,x2,x3),mx=Math.max(x1,x2,x3),a=Math.min(y1,y2,y3),b=Math.max(y1,y2,y3);
  for(let y=a;y<=b;y++)for(let x=mn;x<=mx;x++){const px=x+.5,py=y+.5,d=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3),l1=((y2-y3)*(px-x3)+(x3-x2)*(py-y3))/d,l2=((y3-y1)*(px-x3)+(x1-x3)*(py-y3))/d;if(l1>=0&&l2>=0&&l1+l2<=1)this.px(x,y,m)}return this},
 from(rows,ox,oy){rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.')this.px((ox||0)+x,(oy||0)+y,ch)}));return this}};
function render(g,sc,opt){opt=opt||{};const c=document.createElement('canvas');c.width=g.w*sc;c.height=g.h*sc;const x=c.getContext('2d');
 const at=(i,j)=>i<0||j<0||i>=g.w||j>=g.h?null:g.a[j][i];
 const same=(m,n)=>n&&(n===m||n[0]==='#'||m[0]==='#');
 (opt.sh||[]).forEach(s=>{x.fillStyle=s.c;for(let j=s.y-s.ry;j<=s.y+s.ry;j++)for(let i=s.x-s.rx;i<=s.x+s.rx;i++){const dx=(i-s.x)/s.rx,dy=(j-s.y)/s.ry;if(dx*dx+dy*dy<=1)x.fillRect(i*sc,j*sc,sc,sc)}});
 if(opt.shadow){const s=opt.shadow;x.fillStyle=OL;for(let j=s.y-s.ry;j<=s.y+s.ry;j++)for(let i=s.x-s.rx;i<=s.x+s.rx;i++){const dx=(i-s.x)/s.rx,dy=(j-s.y)/s.ry;if(dx*dx+dy*dy<=1&&(i+j)%2===0)x.fillRect(i*sc,j*sc,sc,sc)}}
 for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const m=g.a[j][i];let col=null;
  if(m){if(m[0]==='#')col=m;else{const t=MAT[m],u=at(i,j-1),l=at(i-1,j),d=at(i,j+1),r=at(i+1,j),li=!same(m,u)||!same(m,l),da=!same(m,d)||!same(m,r);col=li&&!da?t[0]:da&&!li?t[2]:t[1]}}
  else if(at(i,j-1)||at(i,j+1)||at(i-1,j)||at(i+1,j))col=opt.ol||OL;
  if(col){x.fillStyle=col;x.fillRect(i*sc,j*sc,sc,sc)}}
 return c}
const putc=(cv,src)=>{if(cv.width!==src.width||cv.height!==src.height){cv.width=src.width;cv.height=src.height}const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);x.drawImage(src,0,0)};
MAT.q=['#5E6A8A','#1A1A24','#2A2440'];MAT.m=['#E8C9A0','#D9B98E','#A88A62'];
const hsh=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967295};
MAT.h=['#b8825a','#8b5a3c','#5a3724'];
function catGrid2(o){const g=new Grid(48,48),by=o.by||0,ex=o.eat?3:0,ey=(o.eat?6:0)+(o.eat===2?1:0),tp=[0,1,2,1][o.tail||0],CC='#3a2214';
 [[35,43],[39,43.5],[42,42],[44,39],[45+tp*.5,35.5],[45+tp,32]].forEach((p,i)=>g.ell(p[0],p[1],i<4?3.3:2.9,i<4?3:2.8,'h'));
 g.ell(22,34+by,13,11,'h');g.ell(30,37+by,7,8,'h');g.ell(16,44,3.6,2.6,'h');g.ell(25,44,3.6,2.6,'h');
 g.ell(21,38+by,6,6.5,'C');g.px(15,45,'C');g.px(16,45,'C');g.px(24,45,'C');g.px(25,45,'C');
 const hx=22+ex,hy=18+by+ey,et=o.ear?1:0;
 g.tri(hx-10,hy-3,hx-9,hy-14,hx-3,hy-8,'h');g.tri(hx+10,hy-3,hx+9+et,hy-14+et,hx+3,hy-8,'h');
 g.ell(hx,hy,11,9.5,'h');g.ell(hx-8,hy+4,3.4,3,'C');g.ell(hx+8,hy+4,3.4,3,'C');
 g.tri(hx-8,hy-5,hx-8,hy-11,hx-5,hy-7,'#d98f8f');g.tri(hx+8,hy-5,hx+8+et,hy-11+et,hx+5,hy-7,'#d98f8f');
 /* kıvırcık kenar: siluetin dış kenarına düzenli aralıklı küçük tutamlar (yumuşatmasız dalgalı kenar) */
 const add=[];for(let y=1;y<47;y++)for(let x=1;x<47;x++){const m=g.a[y][x];if(m!=='h'&&m!=='C')continue;for(const[dx,dy]of [[0,-1],[-1,0],[1,0]]){if(!g.a[y+dy][x+dx]&&(x+2*y)%4===0&&y<42)add.push([x+dx,y+dy,m])}}add.forEach(p=>g.px(p[0],p[1],p[2]));
 /* kulak ucu püskülleri */
 g.px(hx-9,hy-15,'C');g.px(hx-10,hy-16,'C');g.px(hx+9+et,hy-15+et,'C');g.px(hx+10+et,hy-16+et,'C');
 /* başın üstünde kıvırcık tutamlar */
 for(const dx of [-5,-1,3])g.from([".#.","#.#"],hx+dx,hy-11);
 /* gövdede ve göğüste küçük "c" kıvrımları */
 const curl=(x0,y0,col)=>[[1,0],[2,0],[0,1],[1,2],[2,2]].forEach(([u,v])=>g.px(x0+u,y0+v,col));
 curl(26,30+by,'#5a3724');curl(31,36+by,'#5a3724');curl(13,32+by,'#5a3724');curl(19,37+by,'#cdb084');curl(hx-9,hy+3,'#cdb084');curl(hx+7,hy+3,'#cdb084');
 /* mavi gözler: iris, açık iç ton, beyaz parlama, dikey göz bebeği */
 const E=(x0,y0)=>{if(o.eye==='c'){g.rect(x0-1,y0+2,5,1,CC);return}g.rect(x0,y0,4,4,'#4aa3e0');g.rect(x0,y0,4,1,'#8ecbf2');g.px(x0+3,y0+1,'#8ecbf2');g.px(x0+1,y0,'#1a1420');g.px(x0+1,y0+1,'#1a1420');g.px(x0+1,y0+2,'#1a1420');g.px(x0+1,y0+3,'#1a1420');g.px(x0+3,y0,'#ffffff')};
 if(!o.eat){E(hx-7,hy-2);E(hx+3,hy-2)}else{g.rect(hx-7,hy,4,1,CC);g.rect(hx+3,hy,4,1,CC)}
 g.px(hx-1,hy+3,'#d98f8f');g.px(hx,hy+3,'#d98f8f');g.px(hx-1,hy+4,CC);g.px(hx,hy+4,CC);
 if(o.lick){g.rect(hx-1,hy+5,2,2,'#FF8A8D')}
 [[-12,3],[-13,3],[-14,3],[-15,2],[-12,5],[-13,5],[-14,6],[12,3],[13,3],[14,3],[15,2],[12,5],[13,5],[14,6]].forEach(p=>g.px(hx+p[0]-(p[0]<0?0:1),hy+p[1],'#efe3c8'));
 return g}
function catCanvas2(o,sc){return render(catGrid2(o),sc||4,{ol:'#3a2214',sh:[{x:24,y:47,rx:17,ry:1,c:'rgba(58,34,20,.25)'},{x:24,y:47,rx:11,ry:1,c:'rgba(58,34,20,.25)'}]})}
function bowlGrid2(fill){const g=new Grid(40,18);g.ell(20,11,18,6,'c');g.rect(2,8,36,6,'c');g.ell(20,14,15,3.5,'c');
 g.ell(20,6.5,18,4.5,'m');g.ell(20,6.5,14.5,2.8,'#3A2A28');g.px(10,5,'#5A4440');g.px(11,5,'#5A4440');g.px(28,8,'#5A4440');
 for(const x0 of [6,14,24,32]){g.px(x0,11,'m');g.px(x0+1,10,'m');g.px(x0+2,11,'m');g.px(x0+1,12,'m')}
 if(fill>0){const h=1+fill*3.2;g.ell(20,7.4-fill*1.6,14*(.6+.4*fill),h,'n');for(let i=0;i<26*fill;i++){const x=Math.round(7+hsh(i,3)*26),y=Math.round(6-fill*2+hsh(i,9)*h*1.6);if(g.a[y]&&g.a[y][x]==='n')g.px(x,y,hsh(i,5)<.5?'#E8A486':'#6B4128')}g.px(17,Math.round(5-fill*2),'#FFF6E0');g.px(18,Math.round(5-fill*2),'#E8A486')}
 return g}
function bowlCanvas2(fill,sc){return render(bowlGrid2(fill),sc||3,{sh:[{x:20,y:17,rx:18,ry:1,c:'rgba(58,34,20,.25)'},{x:20,y:17,rx:12,ry:1,c:'rgba(58,34,20,.25)'}]})}
MAT.C=['#f3dfba','#e8cfa5','#cdb084'];
MAT.y=['#fffaf0','#f4efe4','#cfc7b4'];MAT.Y=['#4a4a55','#2a2a32','#1a1a20'];
const SPOT='#2a2a32',DOL2='#2a2a32',SHC='rgba(58,34,20,.25)';
const DSH2=[{x:20,y:40,rx:17,ry:1.4,c:SHC},{x:20,y:40,rx:11,ry:1,c:SHC}];
const dspot=(g,pts)=>pts.forEach(p=>g.px(p[0],p[1],SPOT));
function dogGrid2(o){const g=new Grid(40,42),j=o.jump?-1:0,by=(o.by||0)+j,t=o.tail||0;
 if(t===3){g.ell(31,37+j,2.6,1.6,'y');g.ell(35,38+j,2.4,1.3,'y');dspot(g,[[34,38+j]])}
 else{const tp=[[33,35],[34,34],[35,33]][t];g.ell(30.5,34.5+j,2.4,1.9,'y');g.ell(tp[0],tp[1]+j,2.1,1.7,'y');dspot(g,[[tp[0],tp[1]+j]])}
 g.ell(25,31+by,6.5,6.2,'y');g.ell(17,30+by,8.5,7.5,'y');
 g.rect(12,31+by,3,7-by-j,'y');g.rect(18,32+by,3,6-by-j,'y');g.rect(11,38+j,4,2,'y');g.rect(18,38+j,4,2,'y');g.ell(27.5,38.6+j,3,1.3,'y');
 /* gövde benekleri: sırtta ve butta 3-5 büyük, bacaklarda küçük, düzensiz */
 dspot(g,[[24,27+by],[25,27+by],[24,28+by],[25,28+by],[26,28+by],[28,31+by],[29,31+by],[28,32+by],[20,26+by],[21,26+by],[21,27+by],[27,35+by],[26,35+by],[23,33+by],[13,30+by],[14,30+by],[13,34+by],[19,35+by],[12,37+j],[20,38+j],[29,38+j],[16,33+by]]);
 const hx=o.head==='eat'?4:0,hy=(o.head==='eat'?7:o.head==='down'?4:0)+by;
 g.ell(17+hx,14+hy,9,8,'y');
 const eu=o.ear===1?-3:o.ear===2?2:0;
 g.ell(8.6+hx,16+hy+eu,2.8,o.ear===1?4.5:6,'Y');
 g.ell(25.4+hx,15+hy+eu,2.4,o.ear===1?4.2:5.6,'Y');
 g.ell(20+hx,18.2+hy,4.6,3.2,'y');
 dspot(g,[[13+hx,8+hy],[14+hx,8+hy],[21+hx,9+hy],[11+hx,17+hy],[17+hx,19+hy],[23+hx,20+hy],[18+hx,20+hy]]);
 g.rect(21+hx,16+hy,3,2,'#1a1a20');g.px(21+hx,16+hy,'#4a4a55');
 g.px(21+hx,19+hy,DOL2);g.px(22+hx,20+hy,DOL2);g.px(23+hx,19+hy,DOL2);
 if(o.tongue){g.px(22+hx,21+hy,'#d9788a');g.px(23+hx,21+hy,'#d9788a')}
 const closed=o.eye==='c'||o.head==='eat'||o.head==='down';
 for(const ex of [13,19]){if(closed)g.rect(ex+hx,13+hy,2,1,'#2b1d16');else{g.rect(ex+hx,12+hy,2,2,'#2b1d16');g.px(ex+hx,12+hy,'#ffffff')}}
 if(o.brow==='s'){g.px(13+hx,10+hy,'#cfc7b4');g.px(14+hx,9+hy,'#cfc7b4');g.px(19+hx,9+hy,'#cfc7b4');g.px(20+hx,10+hy,'#cfc7b4')}
 g.rect(10,22+by,14,2,'#c0453f');g.rect(16,24+by,2,2,'#f2c14e');
 return g}
function dogCanvas2(o,sc){return render(dogGrid2(o),sc||4,{ol:DOL2,sh:DSH2})}
const pat=(g,rows,x0,y0,map)=>rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(map[ch])g.px(x0+x,y0+y,map[ch])}));
function catOutfit(g,o,id){if(!id)return;const ex=o.eat?3:0,ey=(o.eat?6:0)+(o.eat===2?1:0),by=o.by||0,hx=22+ex,hy=18+by+ey;
 if(id==='kfular'){for(let x=hx-8;x<=hx+8;x++){g.px(x,hy+8,'#D24A3C');g.px(x,hy+9,'#A8322C')}pat(g,['##','##','#.','##'],hx+4,hy+10,{'#':'#D24A3C'})}
 else if(id==='kpapyon')pat(g,['##...##','###.###','#######','###.###','##...##'],hx-3,hy+7,{'#':'#3E7BE0'}),g.px(hx,hy+9,'#24508F');
 else if(id==='kbere'){pat(g,['....#######....','..###########..','.#############.','###############','bbbbbbbbbbbbbbb'],hx-7,hy-13,{'#':'#E0A93B','b':'#B07A22'});pat(g,['.#.','###','.#.'],hx-1,hy-16,{'#':'#F4EEE3'})}
 else if(id==='kgozluk'){const fr=(x0,y0)=>{for(let k=0;k<6;k++){g.px(x0+k,y0,'#1E1A2A');g.px(x0+k,y0+5,'#1E1A2A');g.px(x0,y0+k,'#1E1A2A');g.px(x0+5,y0+k,'#1E1A2A')}};fr(hx-8,hy-3);fr(hx+2,hy-3);g.px(hx-2,hy-1,'#1E1A2A');g.px(hx-1,hy-1,'#1E1A2A');g.px(hx,hy-1,'#1E1A2A');g.px(hx+1,hy-1,'#1E1A2A')}
 else if(id==='kkaptan')pat(g,['...wwwwwwwwwww...','..wwwwwwwwwwwww..','.wwwwwwwgwwwwwww.','.nnnnnnnnnnnnnnn.','nnnnnnnnnnnnnnnnn'],hx-8,hy-14,{w:'#F4F4F7',g:'#F2C14E',n:'#1F2C5C'});
 else if(id==='ktac')pat(g,['#.....#.....#','##...###...##','#############','#b##r###r##b#'],hx-6,hy-15,{'#':'#F2C14E',r:'#D23C4E',b:'#3E7BE0'})}
function dogOutfit(g,o,id){if(!id)return;const j=o.jump?-1:0,by=(o.by||0)+j,hx=o.head==='eat'?4:0,hy=(o.head==='eat'?7:o.head==='down'?4:0)+by,cx=17+hx;
 if(id==='dfular'){for(let x=9;x<=24;x++){g.px(x,22+by,'#2FA36B');g.px(x,23+by,'#1F7A4E')}pat(g,['##','##','#.'],20,24+by,{'#':'#2FA36B'})}
 else if(id==='dgozluk'){g.rect(12+hx,11+hy,4,3,'#15151C');g.rect(18+hx,11+hy,4,3,'#15151C');g.rect(16+hx,12+hy,2,1,'#15151C');g.px(13+hx,11+hy,'#5A6384');g.px(19+hx,11+hy,'#5A6384')}
 else if(id==='dparti'){for(let k=0;k<7;k++){const y=6+hy-k,w=Math.max(0,6-k);for(let x=-Math.ceil(w/2);x<=Math.floor(w/2);x++)g.px(cx+2+x,y,k%2?'#F2C14E':'#E0566A')}g.px(cx+2,hy-2,'#F4F4F7')}
 else if(id==='dkovboy'){g.rect(cx-6,2+hy,12,4,'#8B5A2B');g.rect(cx-6,5+hy,12,1,'#4A2E14');g.rect(cx-12,6+hy,24,1,'#6B4320')}
 else if(id==='dmadalya'){g.px(16,24+by,'#3E7BE0');g.px(17,24+by,'#3E7BE0');g.rect(15,25+by,4,3,'#F2C14E');g.px(16,26+by,'#B8861F')}
 else if(id==='dpelerin'){for(let y=0;y<11;y++){const a=Math.round(20+y*.3),b=Math.round(27+y*.45);for(let x=a;x<=b;x++)g.px(x,23+by+y,x===b?'#8E1F2B':'#C8323F')}}}
const SVGW=(inner)=>`<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#fff" stroke-width="7" stroke-linejoin="round" fill="#fff">${inner.replace(/fill="[^"]*"/g,'')}</g>${inner}</svg>`;
const STKR={
 spati:SVGW('<circle cx="32" cy="32" r="24" fill="#1F2A57"/><ellipse cx="22" cy="26" rx="4" ry="5" fill="#F2B83C"/><ellipse cx="29" cy="20" rx="4" ry="5" fill="#F2B83C"/><ellipse cx="37" cy="20" rx="4" ry="5" fill="#F2B83C"/><ellipse cx="44" cy="26" rx="4" ry="5" fill="#F2B83C"/><path d="M32 30c-7 0-12 6-12 11 0 4 4 5 7 4 3-1 7-1 10 0 3 1 7 0 7-4 0-5-5-11-12-11z" fill="#F2B83C"/>'),
 skalp:SVGW('<path d="M32 54L13 35a11 11 0 0 1 19-13 11 11 0 0 1 19 13z" fill="#E0566A"/><path d="M20 26a6 6 0 0 1 6-5" stroke="#FFB3BE" stroke-width="3" fill="none" stroke-linecap="round"/>'),
 syildiz:SVGW('<path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z" fill="#F2C14E"/>'),
 sroket:SVGW('<path d="M32 6c9 7 13 18 11 30H21C19 24 23 13 32 6z" fill="#E8EDF7"/><circle cx="32" cy="24" r="5" fill="#4F7BEA"/><path d="M21 36l-7 10 9-3zM43 36l7 10-9-3z" fill="#E0566A"/><path d="M27 41h10l-5 13z" fill="#F2B83C"/>'),
 say:SVGW('<circle cx="34" cy="32" r="20" fill="#F4E7B8"/><circle cx="42" cy="26" r="20" fill="#1F2A57"/><circle cx="20" cy="44" r="2.5" fill="#C9B87A"/><circle cx="16" cy="12" r="2" fill="#F2C14E"/><circle cx="52" cy="50" r="2" fill="#F2C14E"/>'),
 skedi:SVGW('<path d="M12 22l6-14 10 9h8l10-9 6 14v18c0 9-9 16-20 16S12 49 12 40z" fill="#C88A55"/><circle cx="24" cy="34" r="3.5" fill="#1A1420"/><circle cx="40" cy="34" r="3.5" fill="#1A1420"/><path d="M29 42h6l-3 3z" fill="#E07A8A"/>'),
 smum:SVGW('<rect x="10" y="10" width="44" height="44" rx="8" fill="#0E1530"/><path d="M18 40v8M18 26v6" stroke="#3FD3A0" stroke-width="2"/><rect x="15" y="30" width="6" height="12" fill="#3FD3A0"/><path d="M30 30v6M30 18v4" stroke="#3FD3A0" stroke-width="2"/><rect x="27" y="22" width="6" height="12" fill="#3FD3A0"/><path d="M42 22v4M42 12v4" stroke="#3FD3A0" stroke-width="2"/><rect x="39" y="15" width="6" height="10" fill="#3FD3A0"/>'),
 selmas:SVGW('<path d="M18 14h28l10 12-24 28L8 26z" fill="#7CC8FF"/><path d="M18 14l6 12h16l6-12M8 26h48M24 26l8 28 8-28" fill="none" stroke="#3E8FE0" stroke-width="2"/>')};
