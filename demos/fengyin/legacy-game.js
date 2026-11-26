/* Local creative woodblock simulation. No outside images, services, or dependencies. */
(() => {
  'use strict';
  let liveView;
  function render(target){
    const previous=target.querySelector('.fy-classic');
    if(previous&&previous===liveView)return;
    if(liveView){target.replaceChildren(liveView);return;}
    target.innerHTML=`<article class="fy-classic"><div class="fy-eyebrow">工坊 / CARVE & PRINT</div><h1>自由刻印</h1><div class="fy-actions"><a href="#/workshop" class="fy-btn soft">分步套印</a><a href="#/tools" class="fy-btn soft">案上工具</a><a href="#/topic/printing" class="fy-textlink">阅读套印工艺 ↗</a></div><section id="woodblock-game" aria-label="自由刻印操作区"></section></article>`;
    liveView=target.firstElementChild;
    init(liveView.querySelector('#woodblock-game'));
  }
  window.ClassicGame={render};
  function init(mount){

  mount.innerHTML = `
    <div class="wg-heading"><div><span class="wg-kicker">YOUR OWN WOODBLOCK PRINT</span><h2>刻一块版，寄一份祝福</h2></div><p>挑一张纸，刻下线条，再逐色拓印。把自己的印张做成年画明信片。用数字印版观察刻痕、色版与印张的关系。</p></div>
    <div class="wg-stages" aria-label="创作步骤"><span><b>01</b>选纸</span><span><b>02</b>刻版</span><span><b>03</b>拓印</span><span><b>04</b>做明信片</span></div>
    <section class="wg-paper-choice" aria-label="选择拓印纸色"><h3 class="wg-step-label">01 / 先挑一张纸</h3><div class="wg-paper-options"><button type="button" class="wg-paper-option" data-paper="cream" style="--paper-tone:#fbf6e8" aria-pressed="true">暖米纸</button><button type="button" class="wg-paper-option" data-paper="white" style="--paper-tone:#f4f3eb" aria-pressed="false">素白纸</button><button type="button" class="wg-paper-option" data-paper="peach" style="--paper-tone:#f3ddd0" aria-pressed="false">桃粉纸</button></div></section>
    <h3 class="wg-step-label">02 / 在木版上刻线</h3>
    <div class="wg-workbench">
      <div class="wg-board-wrap"><canvas class="wg-board" width="840" height="560" tabindex="0" role="application" aria-label="数字刻版画布。拖动鼠标或手指刻线。键盘可用方向键移动刻刀，空格切换落刀，Escape抬刀。也可使用沿参考线试刻按钮完成练习。" aria-describedby="wg-canvas-help"></canvas><div class="wg-board-note"><span>浅金虚线为参考，不会自动印出</span><span id="wg-stroke-count">已刻 0 笔</span></div></div>
      <div class="wg-controls">
        <fieldset class="wg-field"><legend>参考图样</legend><div class="wg-patterns"><button type="button" class="wg-pattern" data-pattern="flower" aria-pressed="true">莲花</button><button type="button" class="wg-pattern" data-pattern="fish" aria-pressed="false">鱼纹</button><button type="button" class="wg-pattern" data-pattern="ruyi" aria-pressed="false">如意</button><button type="button" class="wg-pattern" data-pattern="free" aria-pressed="false">自由创作</button></div></fieldset>
        <div class="wg-field"><label class="wg-label" for="wg-knife">刻刀宽度</label><div class="wg-range"><input type="range" id="wg-knife" min="3" max="18" value="7" step="1"><output class="wg-width" for="wg-knife">7 px</output></div><p class="wg-help" id="wg-canvas-help">鼠标拖动或手指划过即可刻线。键盘：方向键移动，空格落刀／抬刀，Esc 结束。</p></div>
        <div><button type="button" class="wg-assist">沿参考线试刻</button><div class="wg-action-row"><button type="button" class="wg-undo" disabled>撤销一步</button><button type="button" class="wg-reset" disabled>清空刻版</button></div></div>
        <label class="wg-check"><input type="checkbox" class="wg-mirror" checked> 拓印时左右镜像，观察版与印张的方向变化</label>
      </div>
    </div>
    <section class="wg-print-studio" aria-label="选择印制方式"><div class="wg-print-heading"><h3 class="wg-step-label">03 / 给刻版上色拓印</h3><div class="wg-mode-tabs" aria-label="拓印方式"><button type="button" class="wg-mode" data-mode="single" aria-pressed="true">单色阴刻</button><button type="button" class="wg-mode" data-mode="layers" aria-pressed="false">套色练习</button></div></div>
      <div class="wg-single-controls"><div class="wg-single-row"><fieldset class="wg-field"><legend>拓印墨色</legend><div class="wg-colors"><button type="button" class="wg-color" data-ink="#8f302b" data-color-name="朱砂红" style="--swatch:#8f302b" aria-label="朱砂红" aria-pressed="true"></button><button type="button" class="wg-color" data-ink="#292827" data-color-name="松烟黑" style="--swatch:#292827" aria-label="松烟黑" aria-pressed="false"></button><button type="button" class="wg-color" data-ink="#314c5d" data-color-name="靛青蓝" style="--swatch:#314c5d" aria-label="靛青蓝" aria-pressed="false"></button><button type="button" class="wg-color" data-ink="#49614e" data-color-name="石绿" style="--swatch:#49614e" aria-label="石绿" aria-pressed="false"></button></div><div class="wg-ink-name">当前：朱砂红</div></fieldset><button type="button" class="wg-print">上色 · 拓印</button></div></div>
      <div class="wg-layer-controls" hidden><p class="wg-print-note">选择想印的色版，再逐层拓印。黄、绿、红色块来自凤印工坊的参考图样，墨线来自你刻下的线条；自由创作会把你的笔画叠成彩色轮廓。此练习不复刻真实年画工序。</p><div class="wg-layer-choices" aria-label="选择参与套印的图层"><button type="button" class="wg-layer-choice" data-layer="yellow" style="--layer-color:#d6ad35" aria-pressed="true">土黄</button><button type="button" class="wg-layer-choice" data-layer="green" style="--layer-color:#52724b" aria-pressed="true">石绿</button><button type="button" class="wg-layer-choice" data-layer="red" style="--layer-color:#b23828" aria-pressed="true">朱红</button><button type="button" class="wg-layer-choice" data-layer="ink" style="--layer-color:#22251f" aria-pressed="true">墨线</button></div><div class="wg-layer-progress-row"><progress class="wg-layer-progress" value="0" max="4" aria-label="已完成的套印层数"></progress><span class="wg-layer-count" role="status" aria-live="polite">已印 0 / 4 层</span></div><div class="wg-layer-actions"><button type="button" class="wg-layer-print">拓印第 1 层 · 土黄</button><button type="button" class="wg-layer-reset" disabled>从第一层重印</button></div></div>
    </section>
    <div class="wg-status" role="status" aria-live="polite">已选莲花参考。先刻几笔，或点击“沿参考线试刻”，再试试拓印。</div>
    <section class="wg-result" hidden aria-label="你的拓印作品"><div class="wg-result-head"><h3>你的一纸印迹</h3><div class="wg-result-actions"><button type="button" class="wg-download">下载作品 PNG ↓</button><button type="button" class="wg-save" disabled>存入我的印匣</button><a href="#/library">我的印匣 ↗</a></div></div><canvas class="wg-paper" width="1260" height="900" role="img" aria-label="由你的刻线生成的数字拓印作品"></canvas><p class="wg-disclaimer">这是凤印工坊的数字创作练习。单色阴刻与参考色版只用于交互练习，不能替代凤翔木版年画真实的刻版、套印与染填工序。</p>
      <details class="wg-postcard"><summary>04 / 把印张做成年画明信片</summary><p class="wg-postcard-intro">这张明信片会使用你当前的印张。写一句祝福、留下署名，选个边框，预览会即时更新。</p><div class="wg-card-editor"><div class="wg-card-fields"><label for="wg-greeting">祝福语 · 最多30字<input id="wg-greeting" type="text" maxlength="30" value="新年吉祥" autocomplete="off"></label><label for="wg-signature">署名 · 最多12字<input id="wg-signature" type="text" maxlength="12" placeholder="写下你的名字" autocomplete="off"></label><fieldset class="wg-field"><legend>明信片边框</legend><div class="wg-frame-options"><button type="button" class="wg-frame-option" data-frame="plain" aria-pressed="true">双线</button><button type="button" class="wg-frame-option" data-frame="cloud" aria-pressed="false">如意角</button><button type="button" class="wg-frame-option" data-frame="stamp" aria-pressed="false">邮票</button></div></fieldset><button type="button" class="wg-postcard-download">下载明信片 PNG ↓</button></div><div><canvas class="wg-postcard-preview" width="1600" height="1100" role="img" aria-label="包含你的年画印张、祝福与署名的明信片实时预览"></canvas><p class="wg-postcard-note" aria-live="polite">预览使用当前印张，文字和边框可随时修改。</p></div></div></details>
    </section>
  `;

  const $ = selector => mount.querySelector(selector);
  const $$ = selector => [...mount.querySelectorAll(selector)];
  const canvas = $('.wg-board');
  const ctx = canvas.getContext('2d');
  const paper = $('.wg-paper');
  const paperCtx = paper.getContext('2d');
  const postcard = $('.wg-postcard-preview');
  const cardCtx = postcard.getContext('2d');
  if (!ctx || !paperCtx || !cardCtx) {
    $('.wg-status').textContent = '当前浏览器未启用画布，请使用新版 Edge 或 Chrome 打开本页。';
    return;
  }
  const W = 840, H = 560;
  const board = { x: 44, y: 34, w: 752, h: 492 };
  const papers = { cream:{name:'暖米纸',color:'#fbf6e8'}, white:{name:'素白纸',color:'#f4f3eb'}, peach:{name:'桃粉纸',color:'#f3ddd0'} };
  const layers = { yellow:{name:'土黄',color:'#d6ad35'}, green:{name:'石绿',color:'#52724b'}, red:{name:'朱红',color:'#b23828'}, ink:{name:'墨线',color:'#22251f'} };
  const layerOrder = ['yellow','green','red','ink'];
  const state = { pattern: 'flower', ink: '#8f302b', width: 7, strokes: [], history: [], active: null, pointer: null, keyboardDown: false, keyboardFocus: false, cursor: { x: 420, y: 280 }, dirty: true, mode:'single', paperKey:'cream', selectedLayers:layerOrder.slice(), printedLayers:[], layerCanvases:{}, hasPrint:false, printPaperColor:'#fbf6e8', frame:'plain' };

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const line = (a, b, steps = 15) => Array.from({ length: steps + 1 }, (_, i) => ({ x: a[0] + (b[0] - a[0]) * i / steps, y: a[1] + (b[1] - a[1]) * i / steps }));
  const ellipse = (cx, cy, rx, ry, start = 0, end = Math.PI * 2, steps = 65) => Array.from({ length: steps + 1 }, (_, i) => ({ x: cx + Math.cos(start + (end - start) * i / steps) * rx, y: cy + Math.sin(start + (end - start) * i / steps) * ry }));
  const curve = (a, b, c, steps = 35) => Array.from({ length: steps + 1 }, (_, i) => { const t = i / steps, u = 1 - t; return { x: u*u*a[0] + 2*u*t*b[0] + t*t*c[0], y: u*u*a[1] + 2*u*t*b[1] + t*t*c[1] }; });
  const join = (...parts) => parts.flat();
  const petal = (cx, cy, angle, length, breadth) => {
    const forward = [Math.cos(angle), Math.sin(angle)], side = [-Math.sin(angle), Math.cos(angle)];
    const start = [cx, cy], tip = [cx + forward[0]*length, cy + forward[1]*length];
    return join(curve(start, [cx+forward[0]*length*.6+side[0]*breadth, cy+forward[1]*length*.6+side[1]*breadth], tip), curve(tip, [cx+forward[0]*length*.6-side[0]*breadth, cy+forward[1]*length*.6-side[1]*breadth], start));
  };
  function guides(name) {
    if (name === 'flower') return [
      petal(420,320,-Math.PI/2,185,64), petal(420,320,-2.12,178,57), petal(420,320,-1.02,178,57),
      petal(420,320,-2.63,190,52), petal(420,320,-.51,190,52),
      curve([242,330],[420,400],[598,330]), curve([272,355],[420,424],[568,355]),
      curve([420,372],[414,424],[432,466]),
      join(curve([427,425],[325,366],[295,431]),curve([295,431],[367,473],[427,425])),
      curve([306,431],[372,436],[427,425])
    ];
    if (name === 'fish') return [
      join(curve([232,280],[373,104],[588,267]), curve([588,267],[388,440],[232,280])),
      join(line([588,267],[693,174]),curve([693,174],[655,271],[698,369]),line([698,369],[588,267])),
      ellipse(297,263,12,12), curve([327,222],[357,276],[328,328]),
      join(curve([400,207],[431,123],[483,215]),line([483,215],[400,207])),
      join(curve([404,347],[445,418],[483,335]),line([483,335],[404,347])),
      ...[390,445,500].map(x => curve([x,235],[x+49,276],[x,316])),
      curve([201,391],[369,439],[534,392]), curve([268,429],[452,475],[616,422])
    ];
    if (name === 'ruyi') return [
      join(curve([420,248],[331,149],[282,216]),curve([282,216],[243,294],[330,309]),curve([330,309],[340,375],[420,333]),curve([420,333],[500,375],[510,309]),curve([510,309],[597,294],[558,216]),curve([558,216],[509,149],[420,248])),
      join(curve([420,277],[370,219],[338,249]),curve([338,249],[314,281],[363,287]),curve([363,287],[374,322],[420,301]),curve([420,301],[466,322],[477,287]),curve([477,287],[526,281],[502,249]),curve([502,249],[470,219],[420,277])),
      curve([420,336],[472,392],[430,447]), curve([430,447],[385,476],[355,435]),
      curve([283,384],[236,332],[201,374]), curve([201,374],[185,401],[221,410]),
      curve([557,384],[604,332],[639,374]), curve([639,374],[655,401],[619,410]),
      curve([326,142],[351,103],[374,140]), curve([466,140],[489,103],[514,142])
    ];
    return [];
  }
  const texture = document.createElement('canvas');
  texture.width = W; texture.height = H;
  const tc = texture.getContext('2d');
  tc.fillStyle = '#775034'; tc.fillRect(0,0,W,H);
  let seed = 1793;
  function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  for (let i = 0; i < 170; i++) {
    const y = rand()*H;
    tc.strokeStyle = i%3 ? 'rgba(42,23,11,.14)' : 'rgba(238,186,112,.12)';
    tc.lineWidth = .5+rand()*2;
    tc.beginPath(); tc.moveTo(-20,y);
    tc.bezierCurveTo(210,y+(rand()-.5)*36,590,y+(rand()-.5)*32,W+20,y+(rand()-.5)*17); tc.stroke();
  }
  for (let i=0;i<1400;i++) { tc.fillStyle = i%2 ? '#ffffff05' : '#00000008'; tc.fillRect(rand()*W,rand()*H,1+rand()*2,1); }

  function rounded(context, x, y, width, height, radius) {
    context.beginPath(); context.moveTo(x+radius,y); context.arcTo(x+width,y,x+width,y+height,radius); context.arcTo(x+width,y+height,x,y+height,radius); context.arcTo(x,y+height,x,y,radius); context.arcTo(x,y,x+width,y,radius); context.closePath();
  }
  function paintLine(context, stroke, color) {
    if (!stroke.points.length) return;
    context.lineWidth = stroke.width; context.strokeStyle = color; context.fillStyle = color;
    context.lineJoin = 'round'; context.lineCap = 'round';
    const first = stroke.points[0];
    if (stroke.points.length===1) { context.beginPath(); context.arc(first.x,first.y,stroke.width/2,0,Math.PI*2); context.fill(); return; }
    context.beginPath(); context.moveTo(first.x,first.y);
    for(let i=1;i<stroke.points.length;i++) context.lineTo(stroke.points[i].x,stroke.points[i].y);
    context.stroke();
  }
  function drawBoard() {
    ctx.clearRect(0,0,W,H); ctx.drawImage(texture,0,0);
    ctx.save(); rounded(ctx,board.x,board.y,board.w,board.h,9); ctx.clip();
    ctx.fillStyle = '#d3a06b13'; ctx.fillRect(board.x,board.y,board.w,board.h);
    ctx.setLineDash([6,8]); ctx.globalAlpha = .65;
    guides(state.pattern).forEach(points => paintLine(ctx,{points,width:2},'#efc791'));
    ctx.setLineDash([]); ctx.globalAlpha = 1;
    state.strokes.forEach(stroke => paintLine(ctx,stroke,'#f6e2bd'));
    if(state.active) paintLine(ctx,state.active,'#fae8c7');
    ctx.restore();
    ctx.strokeStyle='#3a241c';ctx.lineWidth=3;rounded(ctx,board.x,board.y,board.w,board.h,9);ctx.stroke();
    ctx.strokeStyle='#ba8f5e';ctx.lineWidth=1;rounded(ctx,board.x+3,board.y+3,board.w-6,board.h-6,7);ctx.stroke();
    if(state.keyboardFocus) {
      ctx.beginPath(); ctx.arc(state.cursor.x,state.cursor.y,state.width/2+6,0,Math.PI*2); ctx.strokeStyle=state.keyboardDown?'#fff4d7':'#e2c797';ctx.lineWidth=1.5;ctx.stroke();
      ctx.beginPath();ctx.moveTo(state.cursor.x-12,state.cursor.y);ctx.lineTo(state.cursor.x+12,state.cursor.y);ctx.moveTo(state.cursor.x,state.cursor.y-12);ctx.lineTo(state.cursor.x,state.cursor.y+12);ctx.stroke();
    }
  }
  let frame = 0;
  function redraw() { if(!frame) frame=requestAnimationFrame(()=>{frame=0;drawBoard();}); }
  function say(message) { $('.wg-status').textContent = message; }
  function refresh() {
    $('#wg-stroke-count').textContent = `已刻 ${state.strokes.length} 笔`;
    $('.wg-undo').disabled = !state.history.length;
    $('.wg-reset').disabled = !state.strokes.length;
    redraw();
  }
  function remember() { state.history.push(state.strokes.slice()); if(state.history.length>60) state.history.shift(); }
  function invalidatePrint() {
    state.dirty=true;state.printedLayers=[];state.layerCanvases={};updateLayerUI();updateExportUI();
    if(state.hasPrint) $('.wg-postcard-note').textContent='刻版或印制设置已更新。明信片仍显示上一张印张，请重新拓印后导出。';
  }
  function changed(message) { invalidatePrint();refresh();say(message); }
  function position(event) {
    const rect=canvas.getBoundingClientRect();
    return {x:clamp((event.clientX-rect.left)*W/rect.width,board.x+5,board.x+board.w-5),y:clamp((event.clientY-rect.top)*H/rect.height,board.y+5,board.y+board.h-5)};
  }
  function stopDrawing() {
    if(!state.active)return;
    state.strokes.push(state.active); state.active=null; state.pointer=null; state.keyboardDown=false;
    changed(`已刻 ${state.strokes.length} 笔。可以继续刻线，再选择单色拓印或逐层套色。`);
  }
  canvas.addEventListener('pointerdown', event => {
    if(event.button!==0 || state.pointer!==null)return;
    event.preventDefault();stopDrawing();remember();
    state.keyboardFocus=false;state.pointer=event.pointerId;state.cursor=position(event);
    state.active={points:[state.cursor],width:state.width};
    canvas.setPointerCapture(event.pointerId);canvas.focus({preventScroll:true});redraw();
  });
  canvas.addEventListener('pointermove', event => {
    if(event.pointerId!==state.pointer || !state.active)return;
    const points=typeof event.getCoalescedEvents==='function'?event.getCoalescedEvents():[event];
    (points.length?points:[event]).forEach(sample=>{const point=position(sample);const last=state.active.points[state.active.points.length-1];if(Math.hypot(point.x-last.x,point.y-last.y)>.8){state.active.points.push(point);state.cursor=point;}});redraw();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(name=>canvas.addEventListener(name,event=>{if(event.pointerId===state.pointer)stopDrawing();}));
  canvas.addEventListener('focus',()=>{state.keyboardFocus=true;redraw();});
  canvas.addEventListener('blur',()=>{state.keyboardFocus=false;if(state.keyboardDown)stopDrawing();redraw();});
  canvas.addEventListener('keydown',event=>{
    if(event.code==='Space') {event.preventDefault();if(event.repeat)return;state.keyboardFocus=true;if(state.keyboardDown)stopDrawing();else{remember();state.keyboardDown=true;state.active={points:[{...state.cursor}],width:state.width};say('刻刀已落下：用方向键刻线，空格或 Esc 抬刀。');}redraw();return;}
    if(event.key==='Escape'){event.preventDefault();stopDrawing();return;}
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
    if(!delta)return;event.preventDefault();state.keyboardFocus=true;const step=event.shiftKey?16:6;
    state.cursor={x:clamp(state.cursor.x+delta[0]*step,board.x+8,board.x+board.w-8),y:clamp(state.cursor.y+delta[1]*step,board.y+8,board.y+board.h-8)};
    if(state.keyboardDown&&state.active)state.active.points.push({...state.cursor});redraw();
  });

  $$('.wg-pattern').forEach(button=>button.addEventListener('click',()=>{
    stopDrawing();state.pattern=button.dataset.pattern;
    $$('.wg-pattern').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    $('.wg-assist').disabled=state.pattern==='free';invalidatePrint();redraw();
    say(state.pattern==='free'?'已切换自由创作；已刻的线条会保留，尽情画下自己的纹样。':`已切换${button.textContent}参考，已有刻线保留。浅金虚线不会自动印出。`);
  }));
  $('#wg-knife').addEventListener('input',event=>{state.width=Number(event.target.value);$('.wg-width').textContent=state.width+' px';redraw();});
  $$('.wg-color').forEach(button=>button.addEventListener('click',()=>{
    state.ink=button.dataset.ink;invalidatePrint();
    $$('.wg-color').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    $('.wg-ink-name').textContent='当前：'+button.dataset.colorName;say(`已选${button.dataset.colorName}。点击“上色 · 拓印”，尝试新的印张。`);
  }));
  $('.wg-assist').addEventListener('click',()=>{
    stopDrawing();const paths=guides(state.pattern);if(!paths.length)return;remember();
    state.strokes.push(...paths.map(points=>({points,width:state.width})));
    changed('已沿参考线试刻一遍。你可以继续添加手绘细节，或撤销这一步。');
  });
  $('.wg-undo').addEventListener('click',()=>{stopDrawing();if(!state.history.length)return;state.strokes=state.history.pop();changed(`已撤销一步，当前保留 ${state.strokes.length} 笔刻线。`);});
  $('.wg-reset').addEventListener('click',()=>{stopDrawing();if(!state.strokes.length)return;remember();state.strokes=[];changed('木版已清空。可以重新刻线；点击“撤销一步”可恢复刚才的刻版。');});
  $('.wg-mirror').addEventListener('change',()=>{stopDrawing();invalidatePrint();say($('.wg-mirror').checked?'已启用镜像拓印：印张的左右方向与刻版相反。请重新拓印。':'已关闭镜像拓印：印张方向与刻版相同。请重新拓印。');});

  function updateLayerUI() {
    const total=state.selectedLayers.length, done=state.printedLayers.length;
    const next=state.selectedLayers.find(key=>!state.printedLayers.includes(key));
    $('.wg-layer-progress').max=Math.max(1,total);
    $('.wg-layer-progress').value=done;
    $('.wg-layer-count').textContent=`已印 ${done} / ${total} 层`;
    $$('.wg-layer-choice').forEach(button=>{
      button.setAttribute('aria-pressed',String(state.selectedLayers.includes(button.dataset.layer)));
      button.dataset.complete=String(state.printedLayers.includes(button.dataset.layer));
    });
    $('.wg-layer-print').disabled=!next;
    $('.wg-layer-print').textContent=next?`拓印第 ${done+1} 层 · ${layers[next].name}`:'所选色版已全部印好';
    $('.wg-layer-reset').disabled=!done;
  }
  function updateExportUI() {
    const ready=state.hasPrint&&!state.dirty;
    $('.wg-download').disabled=!ready;
    $('.wg-save').disabled=!ready;
    if(!ready) $('.wg-save').textContent='存入我的印匣';
    $('.wg-postcard-download').disabled=!ready;
    $('.wg-postcard').hidden=!ready;
    if(!state.hasPrint)return;
    const partial=state.mode==='layers'&&state.printedLayers.length>0&&state.dirty;
    $('.wg-result-head h3').textContent=ready?'你的一纸印迹':partial?`套色进行中 · ${state.printedLayers.length}/${state.selectedLayers.length} 层`:'设置已更新 · 请重新拓印';
    paper.setAttribute('aria-label',ready?'已完成的数字拓印作品':partial?'尚未完成的套色预览，完成所有所选色版后才能下载':'上一张印张；设置已更新，请重新拓印');
    if(ready){$('.wg-postcard-note').textContent='预览使用当前完成的印张，祝福、署名和边框可实时修改。';renderPostcard();}
  }
  function fillShape(context,points,color) {
    if(!points.length)return;
    context.beginPath();context.moveTo(points[0].x,points[0].y);
    points.slice(1).forEach(point=>context.lineTo(point.x,point.y));
    context.closePath();context.fillStyle=color;context.fill();
  }
  function makeLayer(key) {
    const image=document.createElement('canvas');image.width=W;image.height=H;
    const lc=image.getContext('2d'),color=layers[key].color;
    lc.save();rounded(lc,board.x,board.y,board.w,board.h,4);lc.clip();
    if(key==='ink')state.strokes.forEach(stroke=>paintLine(lc,stroke,color));
    else if(state.pattern==='free'){
      const extra={yellow:24,green:14,red:5}[key];
      state.strokes.forEach(stroke=>paintLine(lc,{points:stroke.points,width:stroke.width+extra},color));
    } else {
      const paths=guides(state.pattern);
      if(state.pattern==='flower'){
        if(key==='yellow')fillShape(lc,paths[0],color);
        if(key==='red')[1,2,3,4].forEach(index=>fillShape(lc,paths[index],color));
        if(key==='green'){
          fillShape(lc,paths[8],color);
          paintLine(lc,{points:paths[7],width:14},color);
          paintLine(lc,{points:paths[6],width:15},color);
        }
      }
      if(state.pattern==='fish'){
        if(key==='yellow')fillShape(lc,paths[0],color);
        if(key==='green')[1,4,5].forEach(index=>fillShape(lc,paths[index],color));
        if(key==='red'){
          [6,7,8].forEach(index=>paintLine(lc,{points:paths[index],width:16},color));
          fillShape(lc,ellipse(287,286,18,13),color);
        }
      }
      if(state.pattern==='ruyi'){
        if(key==='yellow')fillShape(lc,paths[0],color);
        if(key==='red'){
          fillShape(lc,paths[1],color);
          [8,9].forEach(index=>paintLine(lc,{points:paths[index],width:14},color));
        }
        if(key==='green')[2,3,4,5,6,7].forEach(index=>paintLine(lc,{points:paths[index],width:14},color));
      }
    }
    lc.restore();return image;
  }
  function preparePaper() {
    const pc=paperCtx;pc.setTransform(1,0,0,1,0,0);pc.clearRect(0,0,paper.width,paper.height);
    state.printPaperColor=papers[state.paperKey].color;
    pc.fillStyle=state.printPaperColor;pc.fillRect(0,0,paper.width,paper.height);
    seed=29384;
    for(let i=0;i<6000;i++){pc.fillStyle=i%3?'#785d3210':'#fffdf09c';pc.fillRect(rand()*paper.width,rand()*paper.height,rand()*2+.4,.8);}
  }
  function atPrintPosition(paint) {
    const pc=paperCtx,scale=1.35,left=(paper.width-board.w*scale)/2,top=96;
    pc.save();pc.translate(left-board.x*scale,top-board.y*scale);pc.scale(scale,scale);
    rounded(pc,board.x,board.y,board.w,board.h,4);pc.clip();
    if($('.wg-mirror').checked){pc.translate(board.x*2+board.w,0);pc.scale(-1,1);}
    paint(pc);pc.restore();
  }
  function printCaption(text) {
    paperCtx.fillStyle='#6f5f4e';paperCtx.font='17px "Microsoft YaHei",sans-serif';paperCtx.textAlign='center';
    paperCtx.fillText(text,paper.width/2,827);
  }
  function renderPrint() {
    stopDrawing();
    if(!state.strokes.length){say('先在木版上刻几笔，或点击“沿参考线试刻”，再上色拓印。');return false;}
    preparePaper();
    atPrintPosition(pc=>{
      pc.fillStyle=state.ink;pc.fillRect(board.x,board.y,board.w,board.h);
      seed=87264;
      for(let i=0;i<1900;i++){pc.fillStyle=state.printPaperColor+(i%5?'22':'55');pc.fillRect(board.x+rand()*board.w,board.y+rand()*board.h,rand()*2.3+.4,rand()*1.1+.4);}
      state.strokes.forEach(stroke=>paintLine(pc,stroke,state.printPaperColor));
    });
    printCaption('凤印 · 我的阴刻印张');
    state.dirty=false;state.hasPrint=true;$('.wg-result').hidden=false;updateExportUI();
    const mirrorText=$('.wg-mirror').checked?'印张已左右镜像。':'印张与刻版方向相同。';
    say('拓印完成！'+mirrorText+'可以下载 PNG，也可以把印张做成明信片。');return true;
  }
  function renderLayerComposite() {
    preparePaper();
    atPrintPosition(pc=>state.printedLayers.forEach(key=>pc.drawImage(state.layerCanvases[key],0,0)));
    const done=state.printedLayers.length===state.selectedLayers.length;
    printCaption(done?'凤印 · 我的套色印张':`套色预览 · 已印 ${state.printedLayers.length} / ${state.selectedLayers.length} 层，尚未完成`);
  }
  function revealResult() {
    $('.wg-result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  }
  function downloadCanvas(image,name) {
    try {
      const link=document.createElement('a');link.download=name;link.href=image.toDataURL('image/png');
      document.body.appendChild(link);link.click();link.remove();return true;
    } catch(error){say('图片未能导出。请使用新版 Edge 或 Chrome 重试，当前画布会保留。');return false;}
  }
  // Wrap by measured width rather than character count so Chinese, Latin text,
  // punctuation and names all stay inside the printable area.
  function wrapText(context,text,maxWidth) {
    const lines=[];let current='';
    for(const char of Array.from(text)){
      if(char==='\n'){lines.push(current);current='';continue;}
      if(current&&context.measureText(current+char).width>maxWidth){lines.push(current);current=char;}
      else current+=char;
    }
    if(current)lines.push(current);return lines;
  }
  function fitText(context,text,box,startSize,minSize,color,weight='700') {
    let size=startSize,lines=[];
    do {
      context.font=`${weight} ${size}px "Microsoft YaHei","PingFang SC",sans-serif`;
      lines=wrapText(context,text,box.w);
      if(lines.length*size*1.5<=box.h)break;
      size-=2;
    }while(size>=minSize);
    context.font=`${weight} ${Math.max(minSize,size)}px "Microsoft YaHei","PingFang SC",sans-serif`;
    lines=wrapText(context,text,box.w);context.fillStyle=color;context.textAlign='left';context.textBaseline='top';
    const lineHeight=Math.max(minSize,size)*1.5;
    lines.slice(0,Math.floor(box.h/lineHeight)).forEach((textLine,index)=>context.fillText(textLine,box.x,box.y+index*lineHeight));
  }
  function cardFrame() {
    const cc=cardCtx;
    cc.strokeStyle='#b23828';cc.lineWidth=4;cc.setLineDash([]);
    if(state.frame==='stamp'){
      cc.lineWidth=3;cc.setLineDash([10,12]);cc.strokeRect(39,39,1522,1022);cc.setLineDash([]);
      cc.strokeStyle='#b2382870';cc.lineWidth=1;cc.strokeRect(57,57,1486,986);
      // A small postmark is drawn from local vector primitives.
      cc.save();cc.translate(1440,152);cc.rotate(-.16);cc.strokeStyle='#b23828';cc.lineWidth=2;
      cc.beginPath();cc.arc(0,0,54,0,Math.PI*2);cc.stroke();cc.beginPath();cc.arc(0,0,44,0,Math.PI*2);cc.stroke();
      cc.font='700 15px "Microsoft YaHei",sans-serif';cc.fillStyle='#b23828';cc.textAlign='center';cc.textBaseline='middle';cc.fillText('年画邮局',0,-9);cc.fillText('凤印 · 心意',0,13);cc.restore();
    }else if(state.frame==='cloud'){
      cc.strokeRect(42,42,1516,1016);cc.strokeStyle='#b2382866';cc.lineWidth=1;cc.strokeRect(56,56,1488,988);
      [[70,70,1,1],[1530,70,-1,1],[70,1030,1,-1],[1530,1030,-1,-1]].forEach(([x,y,sx,sy])=>{
        cc.save();cc.translate(x,y);cc.scale(sx,sy);cc.strokeStyle='#b23828';cc.lineWidth=3;
        cc.beginPath();cc.moveTo(0,90);cc.lineTo(0,0);cc.lineTo(90,0);cc.stroke();
        cc.beginPath();cc.moveTo(15,72);cc.bezierCurveTo(16,44,59,65,53,36);cc.bezierCurveTo(78,39,76,8,51,15);cc.bezierCurveTo(31,-3,6,23,28,36);cc.bezierCurveTo(6,39,16,70,15,72);cc.stroke();cc.restore();
      });
    }else{
      cc.strokeRect(38,38,1524,1024);cc.strokeStyle='#22251f';cc.lineWidth=1.5;cc.strokeRect(50,50,1500,1000);
    }
  }
  function renderPostcard() {
    if(!state.hasPrint||state.dirty)return;
    const cc=cardCtx;cc.setTransform(1,0,0,1,0,0);cc.clearRect(0,0,postcard.width,postcard.height);
    cc.fillStyle=state.printPaperColor;cc.fillRect(0,0,postcard.width,postcard.height);
    seed=19631;
    for(let i=0;i<5500;i++){cc.fillStyle=i%3?'#785d320c':'#fffdf099';cc.fillRect(rand()*1600,rand()*1100,rand()*2+.5,1);}
    cardFrame();
    cc.drawImage(paper,82,175,950,950*paper.height/paper.width);
    cc.strokeStyle='#b2382866';cc.lineWidth=1.5;cc.beginPath();cc.moveTo(1070,202);cc.lineTo(1070,894);cc.stroke();
    cc.fillStyle='#b23828';cc.textAlign='left';cc.textBaseline='top';cc.font='700 21px "Microsoft YaHei",sans-serif';cc.fillText('一纸年画 · 寄一份祝福',1110,240);
    fitText(cc,$('#wg-greeting').value,{x:1110,y:325,w:350,h:385},49,31,'#22251f');
    const signature=$('#wg-signature').value.trim();
    if(signature)fitText(cc,'来自 '+signature,{x:1110,y:790,w:350,h:112},27,21,'#5b5547','400');
    cc.fillStyle='#b23828';cc.font='700 24px "Microsoft YaHei",sans-serif';cc.textAlign='left';cc.textBaseline='alphabetic';cc.fillText('凤印 · 年画工坊',93,985);
    cc.fillStyle='#625c4e';cc.font='18px "Microsoft YaHei",sans-serif';cc.textAlign='right';cc.fillText('我的数字刻印 · 工坊创作',1500,985);
  }
  $$('.wg-paper-option').forEach(button=>button.addEventListener('click',()=>{
    stopDrawing();if(state.paperKey===button.dataset.paper)return;state.paperKey=button.dataset.paper;
    $$('.wg-paper-option').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    invalidatePrint();say(`已选${papers[state.paperKey].name}。刻线保留，请重新拓印，让新纸色呈现在印张和明信片上。`);
  }));
  $$('.wg-mode').forEach(button=>button.addEventListener('click',()=>{
    stopDrawing();if(state.mode===button.dataset.mode)return;state.mode=button.dataset.mode;
    $$('.wg-mode').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    $('.wg-single-controls').hidden=state.mode!=='single';$('.wg-layer-controls').hidden=state.mode!=='layers';
    invalidatePrint();say(state.mode==='layers'?'已进入套色练习。保留想印的色版，然后逐层点击拓印。':'已进入单色阴刻。选择一种墨色，让刻去的部分露出纸色。');
  }));
  $$('.wg-layer-choice').forEach(button=>button.addEventListener('click',()=>{
    stopDrawing();const key=button.dataset.layer,selected=state.selectedLayers.includes(key);
    if(selected&&state.selectedLayers.length===1){say('请至少保留一个色版。你也可以选择单色阴刻模式。');return;}
    state.selectedLayers=layerOrder.filter(layer=>layer===key?!selected:state.selectedLayers.includes(layer));
    invalidatePrint();say('色版选择已更新。套印会从第一层重新开始，按土黄、石绿、朱红、墨线的顺序印制所选色版。');
  }));
  $('.wg-layer-reset').addEventListener('click',()=>{stopDrawing();invalidatePrint();say('套色进度已重置，刻线与所选色版保留。点击拓印从第一层开始。');});
  $('.wg-layer-print').addEventListener('click',()=>{
    stopDrawing();
    if(!state.strokes.length){say('先刻下几笔，或点击“沿参考线试刻”，再开始套色。参考色块不会替代你的刻版。');return;}
    const next=state.selectedLayers.find(key=>!state.printedLayers.includes(key));if(!next)return;
    state.layerCanvases[next]=makeLayer(next);state.printedLayers.push(next);
    renderLayerComposite();state.hasPrint=true;state.dirty=state.printedLayers.length!==state.selectedLayers.length;
    $('.wg-result').hidden=false;updateLayerUI();updateExportUI();
    say(state.dirty?`已拓印${layers[next].name}，完成 ${state.printedLayers.length} / ${state.selectedLayers.length} 层。下方是进行中的预览，印完所选色版后即可下载和制作明信片。`:'套色完成！所选色版已逐层合成，可以下载印张，或展开下方的明信片编辑。');
    if(!state.dirty)revealResult();
  });
  $('.wg-print').addEventListener('click',()=>{if(renderPrint())revealResult();});
  $('.wg-download').addEventListener('click',()=>{
    if(!state.hasPrint||state.dirty){say('请先完成当前拓印，再下载作品。');return;}
    if(downloadCanvas(paper,'凤翔年画-我的数字刻印.png'))say('PNG 作品已生成并下载。也可以继续把印张做成明信片。');
  });
  $('.wg-save').addEventListener('click',()=>{
    if(!state.hasPrint||state.dirty||!window.FY?.savePrint)return;
    try{
      if(window.FY.savePrint({title:'凤印 · 自由刻印',image:paper.toDataURL('image/png')})){
        $('.wg-save').textContent='已存入印匣';
        $('.wg-save').disabled=true;
        say('印张已存入 App 的「我的印匣」。仍可以下载 PNG 或制作明信片。');
      }
    }catch{say('这张印张暂时未能保存。还可以用「下载作品 PNG」保留。');}
  });
  ['#wg-greeting','#wg-signature'].forEach((selector,index)=>$(selector).addEventListener('input',event=>{
    const limit=index?12:30;event.target.value=Array.from(event.target.value.replace(/[\r\n]/g,'')).slice(0,limit).join('');renderPostcard();
  }));
  $$('.wg-frame-option').forEach(button=>button.addEventListener('click',()=>{
    state.frame=button.dataset.frame;$$('.wg-frame-option').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));renderPostcard();
  }));
  $('.wg-postcard').addEventListener('toggle',()=>{if($('.wg-postcard').open)renderPostcard();});
  $('.wg-postcard-download').addEventListener('click',()=>{
    if(!state.hasPrint||state.dirty){say('请先完成当前拓印，再制作和下载明信片。');return;}
    renderPostcard();if(downloadCanvas(postcard,'凤翔年画-我的祝福明信片.png'))say('明信片 PNG 已生成并下载，包含当前印张、祝福语与署名。');
  });
  // Paint the first frame synchronously. Hidden iframes and headless captures can
  // delay requestAnimationFrame until after the browser has taken its snapshot.
  drawBoard();
  refresh();
  updateLayerUI();
  updateExportUI();
  }
})();
