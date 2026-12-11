(() => {
  'use strict';
  const W=480,H=352, paper='#f7e8c8', ink='#34271e';
  const stages=['motif','carve','plates','register','imprint','result'];
  const labels=['选图','刻版','识版','对版','套印','出画'];
  const labelsFull=['选择图样','试刻线版','分辨色版','校准套印','逐版试印','成画留存'];
  const motifs={fish:{name:'莲鱼有余',sub:'鱼与莲｜有余之愿', colors:['#d48f2f','#b83d29','#47715a']}, peony:{name:'牡丹报喜',sub:'牡丹｜富贵之愿',colors:['#db9b35','#b73538','#3c7057']}, fruit:{name:'石榴纳福',sub:'石榴｜多子之意',colors:['#e5a547','#b83a2b','#487151']}};
  const defaults=(id='fish')=>({id,strokes:[],x:13,y:-9,trial:false,plate:0,count:0,rolled:false,compared:false});
  let s=defaults();
  try { const saved=JSON.parse(sessionStorage.getItem('fy-workshop-v1'));if(saved&&Object.hasOwn(motifs,saved.id)&&Array.isArray(saved.strokes))s={...s,...saved};} catch{}
  const api=()=>window.FY;
  const stash=()=>{try{sessionStorage.setItem('fy-workshop-v1',JSON.stringify(s));}catch{}};
  const go=stage=>{stash();api().go('/workshop'+(stage?'/'+stage:''));};
  let mount;
  const cached=new Map();
  const path=(c,d,f,st,w=3)=>{let p=cached.get(d);if(!p){p=new Path2D(d);cached.set(d,p);}if(f){c.fillStyle=f;c.fill(p);}if(st){c.strokeStyle=st;c.lineWidth=w;c.stroke(p);}};
  const ellipse=(c,x,y,rx,ry,angle,f,st,w=3)=>{c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);if(f){c.fillStyle=f;c.fill();}if(st){c.strokeStyle=st;c.lineWidth=w;c.stroke();}};
  const seed=(i)=>((Math.sin(i*91.793+12.5)*14219.532)%1+1)%1;
  const fish=[
    ['M106 172Q138 112 228 116Q306 114 352 171Q313 230 228 230Q140 224 106 172Z',0],
    ['M104 174Q67 126 43 130Q49 165 62 171Q45 192 45 212Q77 211 108 179Z',1],
    ['M177 120Q194 79 262 105L275 120Q227 117 177 120Z',1],
    ['M191 220Q225 263 270 245L272 224Z',1],
    ['M247 177Q214 182 191 209Q233 213 259 192Z',1],
    ['M385 147Q395 111 421 96Q435 111 435 129Q451 119 463 118Q460 154 425 173Q382 173 367 140Q373 140 385 147Z',1],
    ['M423 169Q426 225 414 247Q405 260 385 266L389 270Q434 267 434 223L432 169Z',2],
    ['M420 222Q397 202 373 204Q379 229 418 232Z',2],
    ['M433 220Q459 201 473 204Q463 233 434 233Z',2],
    ['M61 249Q76 234 94 250T131 250T168 250M57 266Q75 251 93 266T131 266T169 266M284 254Q298 243 312 254T342 254T370 254',2,'line']
  ];
  const peony=[
    ['M228 227Q209 195 169 191Q139 204 164 238Q191 267 228 238Q257 270 298 240Q327 216 295 191Q258 190 228 227Z',2],
    ['M226 190Q237 245 223 278M217 241L184 218M232 238L279 214',2,'line'],
    ['M234 182Q191 210 151 177Q126 151 160 136Q127 94 172 76Q186 42 223 68Q252 34 277 77Q323 59 327 100Q354 119 324 146Q350 178 310 194Q270 207 234 182Z',1],
    ['M185 92Q214 65 232 105Q244 72 274 86Q293 106 274 123Q315 125 303 151Q284 171 256 152Q248 182 225 163Q199 175 189 151Q164 147 169 124Q188 116 199 122Q178 107 185 92Z',0],
    ['M226 125Q234 112 250 125Q261 139 241 148Q224 147 226 125Z',1],
    ['M191 118Q207 123 218 132M249 110Q244 113 243 123M252 144Q261 146 274 143M171 151Q188 158 197 151M276 174Q299 181 316 164M159 136L169 126',1,'line']
  ];
  const fruit=[
    ['M210 99Q170 62 126 91Q163 133 216 118Z',2],['M238 106Q274 65 325 94Q291 129 240 125Z',2],
    ['M231 131Q219 92 242 70M135 95Q165 106 196 107M262 110Q285 103 312 99',2,'line'],
    ['M166 146L157 115L183 123L207 105L220 129L252 113L247 147Q284 169 286 207Q286 263 210 277Q137 266 134 213Q129 171 166 146Z',1],
    ['M174 156Q217 130 252 157Q272 180 267 211Q260 250 211 258Q160 249 153 215Q143 178 174 156Z',0],
    ['M323 155L322 129L343 143L366 137L366 159Q400 184 391 220Q380 253 333 247Q289 232 290 202Q294 167 323 155Z',1],
    ['M340 166Q372 165 377 202Q371 236 342 236Q319 227 318 200Q319 180 340 166Z',0]
  ];
  const colorVoids={peony:{2:3},fruit:{3:4,5:6}};
  function drawLayer(c,id,n,mono=false,override){
    const a={fish,peony,fruit}[id], col=motifs[id].colors;
    const line=n===0; c.lineCap='round'; c.lineJoin='round';
    a.forEach(([d,k,open],idx)=>{
      if(line){path(c,d,null,mono?'#edcc8a':ink,open?2.5:4);return;}
      if(k!==n-1)return;
      const fill=mono?'#b87e49':(override||col[k]),hole=colorVoids[id]?.[idx];
      if(hole!==undefined){const mask=d+' '+a[hole][0];let p=cached.get(mask);if(!p){p=new Path2D(mask);cached.set(mask,p);}c.fillStyle=fill;c.fill(p,'evenodd');}
      else path(c,d,open?null:fill,open?fill:null,open?5:4);
    });
    if(line){
      if(id==='fish'){
        path(c,'M280 125Q257 155 281 221M327 167Q332 180 348 176M77 158L101 175L74 189M407 156Q414 135 423 119M417 152Q434 151 449 137',null,mono?'#edcc8a':ink,3);
        ellipse(c,300,157,8,8,0,null,mono?'#edcc8a':ink,3);ellipse(c,302,157,3,3,0,mono?'#edcc8a':ink);
        for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=132+i*24+(j%2)*8,y=146+j*24;path(c,`M${x} ${y}q12 8 1 16`,null,mono?'#edcc8a':ink,2.5);}
      }else if(id==='peony'){
        for(let i=0;i<8;i++){const t=i*Math.PI/4;ellipse(c,238+Math.cos(t)*8,131+Math.sin(t)*7,2.2,2.2,0,mono?'#edcc8a':ink);}
      }
      const l=mono?'#edcc8a':ink;
      c.strokeStyle=l;c.lineWidth=3;c.strokeRect(14,15,452,322);
      c.lineWidth=1;c.strokeRect(21,22,438,308);
      c.fillStyle=l;c.fillRect(113,294,254,18);
      for(let j=0;j<9;j++){c.beginPath();c.moveTo(136+j*26,303);c.lineTo(140+j*26,297);c.lineTo(144+j*26,303);c.lineTo(140+j*26,310);c.closePath();c.fillStyle=mono?'#805039':paper;c.fill();}
      for(const [x,y] of [[31,31],[449,31],[31,321],[449,321]])ellipse(c,x,y,4,4,0,l);
    }else if(id==='fruit'&&n===2){
      for(let j=0;j<4;j++) for(let i=0;i<(j===0?3:4);i++)ellipse(c,175+i*20+(j%2)*7,175+j*19,6,8,0.23,mono?'#b87e49':(override||col[1]));
      for(let j=0;j<3;j++) for(let i=0;i<2;i++)ellipse(c,333+i*15+(j%2)*4,184+j*16,4.8,7,0.25,mono?'#b87e49':(override||col[1]));
    }
  }
  const buffer=document.createElement('canvas');buffer.width=W;buffer.height=H;
  function applyStrokes(c,strokes){
    c.save();c.globalCompositeOperation='destination-out';c.strokeStyle='black';c.fillStyle='black';c.lineWidth=8;c.lineCap='round';c.lineJoin='round';
    for(const stroke of strokes){if(!stroke.length)continue;c.beginPath();c.moveTo(...stroke[0]);c.arc(...stroke[0],4,0,Math.PI*2);c.fill();c.beginPath();c.moveTo(...stroke[0]);for(const pt of stroke.slice(1))c.lineTo(...pt);c.stroke();}c.restore();
  }
  function layer(dst,id,n,{x=0,y=0,mono=false,strokes=[]}={}){const c=buffer.getContext('2d');c.clearRect(0,0,W,H);drawLayer(c,id,n,mono);if(n===0&&strokes.length)applyStrokes(c,strokes);dst.drawImage(buffer,x,y);}
  function base(c,wood){
    c.clearRect(0,0,W,H);c.fillStyle=wood?'#805039':paper;c.fillRect(0,0,W,H);
    c.fillStyle=wood?'#f3bd8535':'#52311925';for(let i=0;i<1450;i++)c.fillRect(seed(i+100)*W,seed(i+1530)*H,1+seed(i+3186)*1.5,1);
    if(wood){for(let i=0;i<30;i++){const y=i*13+seed(i)*5;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(185,y+23,318,y-15,W,y+7);c.strokeStyle=i%2?'#542d1e54':'#bc815736';c.lineWidth=1.4;c.stroke();}}
  }
  function artwork(canvas,opts={}){
    const {id=s.id,wood=false,layers=[1,2,3,0],aligned=true,carved=true,guide=false,overlap=false}=opts;
    const c=canvas.getContext('2d');base(c,wood);
    // The teaching masks extrapolate from local motifs and are not reproductions of historical plates.
    for(const n of layers)layer(c,id,n,{mono:wood,x:n===2&&!aligned?s.x:0,y:n===2&&!aligned?s.y:0,strokes:carved?s.strokes:[]});
    if(guide){c.save();c.strokeStyle='#fff2c6';c.lineWidth=1.5;c.setLineDash([4,4]);c.strokeRect(110,289,260,27);c.restore();}
    if(overlap){const drawMark=(x,y,color)=>{c.beginPath();c.moveTo(x-9,y);c.lineTo(x+9,y);c.moveTo(x,y-9);c.lineTo(x,y+9);c.strokeStyle=color;c.lineWidth=2;c.stroke();};drawMark(52,58,ink);drawMark(52+s.x,58+s.y,'#ab392b');}
  }
  const canvas=(id,title)=>`<canvas id="${id}" width="${W}" height="${H}" role="img" aria-label="${title}"></canvas>`;
  const btn=(act,label,soft=false,disabled=false)=>`<button type="button" class="fy-btn${soft?' soft':''}" data-action="${act}"${disabled?' disabled':''}>${label}</button>`;
  const note=(text)=>`<aside class="fy-ws-note">${text}</aside>`;
  const title=(tag,name,text)=>`<div class="fy-ws-head"><div class="fy-eyebrow">${tag}</div><h1>${name}</h1><p>${text}</p></div>`;
  const side=(tag,html)=>`<div class="fy-ws-aside"><b class="fy-ws-cap">${tag}</b>${html}</div>`;
  const view=(markup)=>{mount.innerHTML=`<section class="fy-page fy-ws">${markup}</section>`;};
  const wsHead=(stage,text)=>`${title('刻印工坊 · '+String(stages.indexOf(stage)+1).padStart(2,'0'),labelsFull[stages.indexOf(stage)],text)}<ol class="fy-ws-steps" aria-label="练习进度">${labels.map((l,i)=>`<li ${stages[i]===stage?'aria-current="step"':''}><small>${String(i+1).padStart(2,'0')}</small> ${l}</li>`).join('')}</ol>`;
  const el=id=>mount.querySelector(`#${id}`);
  function listen(fn){mount.querySelector('.fy-ws').addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b)fn(b.dataset.action,b);});}
  function stageStart(){
    view(`<div class="fy-ws-start">${title('印坊手记 · 01','一张画，几块版？','一张年画上的颜色，可以来自多块各司其职的版。试着亲手把它们对准，印出一张自己的纸上年画。')}
    <div class="fy-ws-layout"><div class="fy-ws-board">${canvas('ws-preview','莲鱼木版年画教学图示')}</div>${side('印坊练习',`<p>选一个吉祥图样，试刻线版的装饰横纹，再观察哪块版负责哪一种颜色。</p><p class="fy-note">约 5 分钟 · 操作可撤回 · 成画可保存</p><div class="fy-actions">${btn('start','进入刻印工坊 →')}</div>`)}</div></div>${note('这是凤翔木版年画工艺的简化练习。图样为原创教学绘制，版次与颜色按本练习设定。')}`);
    artwork(el('ws-preview'),{id:'fish',carved:false});listen((a)=>{if(a==='start')go('motif');});
  }
  function stageMotif(){
    view(`${wsHead('motif','选一幅图作为这次套印的主题。点击图样后即可开始刻版。')}<div class="fy-ws-motifs">${Object.entries(motifs).map(([id,m])=>`<button class="fy-ws-motif" type="button" data-action="motif:${id}">${canvas('motif-'+id,m.name+'教学图示')}<strong>${m.name}</strong><span>${m.sub}</span></button>`).join('')}</div>${note('图样借鉴常见的吉祥寓意；本工坊提供的是可操作的教学版式。')}`);
    for(const id of Object.keys(motifs))artwork(el('motif-'+id),{id,carved:false});
    listen(a=>{if(a.startsWith('motif:')){s=defaults(a.split(':')[1]);go('carve');}});
  }
  function stageCarve(){
    view(`${wsHead('carve','在版底虚线框内划刻两三道装饰纹，看看凹下去的部分如何留白。')}<div class="fy-ws-layout"><div class="fy-ws-board fy-ws-wood">${canvas('ws-carve','线版，版底虚线框内可划刻')}</div>${side('刻去哪里，就留白哪里',`<p>触摸或拖动鼠标刻出细纹；只有底部示范区域可刻，方便保留主图。</p><p id="ws-carve-stat" role="status"></p><div class="fy-actions">${btn('undo','撤销一刀',true)}${btn('keyboard','辅助刻一道',true)}${btn('next','查看分色 →')}</div>`)}</div>${note('屏幕上以亮色显示线版凸起、以木色显示刻去部分。纸上印痕会随刻线改变。')}`);
    const cv=el('ws-carve');let drawing=null;
    cv.classList.add('can-carve');
    const paint=()=>{artwork(cv,{wood:true,layers:[0],guide:true});el('ws-carve-stat').textContent=`已刻 ${s.strokes.length} 道`;
      mount.querySelector('[data-action=undo]').disabled=!s.strokes.length;
      mount.querySelector('[data-action=next]').disabled=!s.strokes.length;};
    const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];};
    const inBand=([x,y])=>x>113&&x<367&&y>=288&&y<=318;
    const clampBand=([x,y])=>[Math.round(Math.min(365,Math.max(115,x))),Math.round(Math.min(313,Math.max(293,y)))];
    cv.addEventListener('pointerdown',e=>{if(e.button!==0||drawing||s.strokes.length>=36)return;const p=pos(e);if(!inBand(p))return;drawing=[clampBand(p)];s.strokes.push(drawing);cv.setPointerCapture(e.pointerId);paint();});
    cv.addEventListener('pointermove',e=>{if(!drawing||drawing.length>=90)return;const p=clampBand(pos(e));const last=drawing.at(-1);if(Math.hypot(p[0]-last[0],p[1]-last[1])>=2){drawing.push(p);paint();}}); const stop=()=>{drawing=null;stash();};
    cv.addEventListener('pointerup',stop);cv.addEventListener('lostpointercapture',stop);cv.addEventListener('pointercancel',stop);
    paint();listen(a=>{if(a==='undo'){s.strokes.pop();paint();stash();}if(a==='keyboard'&&s.strokes.length<36){const x=122+(s.strokes.length*29%220);s.strokes.push([[x,298],[x+7,307],[x+15,298]]);paint();stash();}if(a==='next')go('plates');});
  }
  const colorName=['墨线版','第一色版','第二色版','第三色版'];
  function stagePlates(){
    view(`${wsHead('plates','切换版样，比较墨线版与色版。再看几块版如何合成完整画面。')}<div class="fy-ws-layout"><div class="fy-ws-board">${canvas('ws-plate','分版图样预览')}</div>${side('同一图样，四块印版',`<div class="fy-ws-tabs" aria-label="切换印版">${[...colorName,'叠印预览'].map((l,i)=>`<button type="button" data-action="layer:${i}" aria-pressed="${i===s.plate}">${l}</button>`).join('')}</div><p id="ws-plate-note" role="status"></p>${btn('next','开始对版 →')}`)}</div>${note('这里以线版和三块色版演示分版。传统成画所用版数、色数和顺序会随作品与作坊而变化。')}`);
    const p=()=>{const copy=['墨线版把主要轮廓和细节印到纸上，包括你刚才刻出的纹路。','观察第一块色版覆盖的区域，其他位置此时仍留白。','第二块色版负责另一组颜色区域。下一步用它观察错版。','第三块色版补充分布在其他位置的颜色。','把各块版的印迹叠在一起，完整画面才出现。'];artwork(el('ws-plate'),{layers:s.plate===4?[1,2,3,0]:[s.plate]});el('ws-plate-note').textContent=copy[s.plate];mount.querySelectorAll('[data-action^="layer:"]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===s.plate)));};
    p();listen(a=>{if(a.startsWith('layer:')){s.plate=Number(a.split(':')[1]);if(s.plate===4)s.compared=true;p();stash();}if(a==='next')go('register');});
  }
  function stageRegister(){
    view(`${wsHead('register','第二块色版起初有少量错位。先观察轮廓外露出的颜色，再把左上两枚十字对齐。')}<div class="fy-ws-layout"><div class="fy-ws-board">${canvas('ws-reg','拖动图上的第二块色版，直至红黑十字重合')}</div>${side('校准第二色版',`<div class="fy-ws-nudge" aria-label="逐步移动色版">${[['up','↑','上移'],['left','←','左移'],['right','→','右移'],['down','↓','下移']].map(([k,symbol,label])=>`<button type="button" data-action="${k}" aria-label="${label}">${symbol}</button>`).join('')}</div><p id="ws-reg-stat" role="status"></p><div class="fy-actions">${btn('trial','试印一张',true)}${btn('reset','还原错位',true)}${btn('snap','辅助对齐',true)}${btn('next','确认对版 →')}</div>`)}</div>${note('左上角十字是便于屏幕练习的定位辅助。试印会暂时隐藏标记，让你比较颜色边缘。')}`);
    const cv=el('ws-reg');let drag=null;cv.classList.add('can-register');
    const p=()=>{artwork(cv,{layers:[1,2,3,0],aligned:false,overlap:!s.trial});const clean=Math.abs(s.x)<=2&&Math.abs(s.y)<=2;el('ws-reg-stat').textContent=clean?'红黑十字已重合，可确认对版。':`色版仍有偏移：横向 ${s.x}，纵向 ${s.y}。`;mount.querySelector('[data-action=next]').disabled=!clean;mount.querySelector('[data-action=trial]').textContent=s.trial?'显示定位十字':'试印一张';};
    const change=(x,y)=>{s.x=Math.max(-46,Math.min(46,Math.round(x)));s.y=Math.max(-35,Math.min(35,Math.round(y)));s.trial=false;};
    cv.addEventListener('pointerdown',e=>{if(e.button!==0||drag)return;drag={px:e.clientX,py:e.clientY,x:s.x,y:s.y};cv.setPointerCapture(e.pointerId);});
    cv.addEventListener('pointermove',e=>{if(!drag)return;const r=cv.getBoundingClientRect();change(drag.x+(e.clientX-drag.px)*W/r.width,drag.y+(e.clientY-drag.py)*H/r.height);p();});
    const stop=()=>{drag=null;stash();};cv.addEventListener('pointerup',stop);cv.addEventListener('lostpointercapture',stop);cv.addEventListener('pointercancel',stop);
    p();listen(a=>{const moves={up:[0,-2],down:[0,2],left:[-2,0],right:[2,0]};if(moves[a])change(s.x+moves[a][0],s.y+moves[a][1]);if(a==='trial')s.trial=!s.trial;if(a==='snap')change(0,0);if(a==='reset')change(13,-9);if(a==='next'){s.x=s.y=0;s.count=0;s.rolled=false;go('imprint');return;}p();stash();});
  }
  function stageImprint(){
    view(`${wsHead('imprint','每次只处理一块版。先上色，再覆纸印下这一层。')}<div class="fy-ws-layout"><div class="fy-ws-board" id="ws-imprint-board">${canvas('ws-imprint','当前印纸上的套色效果')}</div>${side('逐版上色与印制',`<progress class="fy-progress" id="ws-count" max="4" value="0" aria-label="已套印版数"></progress><p id="ws-imprint-stat" role="status"></p><div class="fy-actions">${btn('roll','给当前版上色',true)}${btn('print','覆纸试印 →')}${btn('next','查看成画 →')}</div>`)}</div>${note('为方便观察，本练习先呈现三层色块，最后加墨线。实际工艺中，制版前也可先打线稿样，用来规划各色。')}`);
    const cv=el('ws-imprint');const order=[1,2,3,0];
    const p=()=>{artwork(cv,{layers:order.slice(0,s.count)});el('ws-count').value=s.count;el('ws-imprint-stat').textContent=s.count===4?'四块版的印迹已叠在同一张纸上。':`已印 ${s.count}／4 · 当前：${colorName[order[s.count]]}${s.rolled?'，已上色。':'，待上色。'}`;
    mount.querySelector('[data-action=roll]').disabled=s.rolled;mount.querySelector('[data-action=print]').disabled=!s.rolled;mount.querySelector('[data-action=roll]').hidden=s.count===4;mount.querySelector('[data-action=print]').hidden=s.count===4;mount.querySelector('[data-action=next]').hidden=s.count!==4;};
    p();listen(a=>{if(a==='roll'&&!s.rolled&&s.count<4)s.rolled=true;if(a==='print'&&s.rolled&&s.count<4){s.count++;s.rolled=false;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&el('ws-imprint-board').animate)el('ws-imprint-board').animate([{opacity:.6,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:230});}if(a==='next'){go('result');return;}p();stash();});
  }
  function stageResult(){
    const m=motifs[s.id];
    view(`${wsHead('result','把完成的年画保存在本机的「我的」中，或导出一张 PNG。')}<div class="fy-ws-layout"><div class="fy-ws-board fy-ws-frame">${canvas('ws-result',m.name+'套印结果')}</div>${side('凤印 · 印坊成画',`<h2>${m.name}</h2><p>${m.sub}。成画里能同时看到各色版的区域、墨线轮廓和你刻出的留白纹路。</p><div class="fy-actions">${btn('save','保存到我的作品')}${btn('export','导出 PNG',true)}${btn('again','再做一张',true)}</div>`)}</div>${note('导出的图片是《凤印》工坊的教学成画。')}`);
    const cv=el('ws-result');artwork(cv);
    listen(async(a,b)=>{
      if(a==='save'){
        b.disabled=true;
        try{const id=await api().savePrint({title:m.name,image:cv.toDataURL('image/png')});if(id){b.textContent='已保存';api().notify('成画已保存到「我的」');}else{b.disabled=false;api().notify('未能保存，请试用导出 PNG');}}catch{b.disabled=false;api().notify('未能保存，请试用导出 PNG');}
      }
      if(a==='export'){const link=document.createElement('a');link.download=`凤印-${m.name}.png`;link.href=cv.toDataURL('image/png');document.body.append(link);link.click();link.remove();}
      if(a==='again')go('motif');
    });
  }
  function render(parts,target){mount=target;const map={motif:stageMotif,carve:stageCarve,plates:stagePlates,register:stageRegister,imprint:stageImprint,result:stageResult};(map[parts[0]]||stageStart)();const mediaStage={motif:'draft',carve:'carve',plates:'press',register:'register',imprint:'press',result:'finish'}[parts[0]];if(mediaStage)mount.querySelector('.fy-ws')?.insertAdjacentHTML('beforeend',window.FieldMedia?.stagePanel(mediaStage)||'');}
  window.Workshop={render,paintLayer:drawLayer};
})();
