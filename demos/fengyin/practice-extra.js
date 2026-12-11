(() => {
  'use strict';
  const W=480,H=352,ink='#34271e', key='fengyin.v1.practice-drafts';
  const names={fish:'莲鱼有余',peony:'牡丹报喜',fruit:'石榴纳福'};
  const maxRetakes=8;
  const layerNames=['墨线版','赭黄版','朱红版','墨绿版'];
  const baseColors={fish:['#d48f2f','#b83d29','#47715a'],peony:['#db9b35','#b73538','#3c7057'],fruit:['#e5a547','#b83a2b','#487151']};
  const papers={'#f7e8c8':'暖米纸','#fff6e2':'素白纸','#ecd2b3':'浅赭纸'};
  const stamps={'none':'无印章','凤印':'凤印','年年':'年年','吉祥':'吉祥'};
  const variants={image:'纯画面',label:'带展签印张',card:'明信片'};
  const order=[1,2,3,0], phases=['register','print','finish'], byId=id=>Object.hasOwn(names,id)?id:'fish';
  const route=id=>`#/workshop/print/${id}`;
  const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,Number.isFinite(+n)?+n:0));
  const paletteValue=(n,fallback)=>/^#[0-9a-f]{6}$/i.test(n)?n:fallback;
  const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k))??fallback;}catch{return fallback;}};
  const write=(k,value)=>{try{localStorage.setItem(k,JSON.stringify(value));return true;}catch{return false;}};
  const drafts=()=>{const v=read(key,{});return v&&typeof v==='object'&&!Array.isArray(v)?v:{};};
  const defaults=id=>({id,phase:'register',x:22,y:-15,trial:null,retakes:[],activeSample:0,attempts:0,count:0,order:[...order],paper:Object.keys(papers)[0],colors:[...baseColors[id]],experiment:false,stamp:'none',variant:'image',date:'',trialSaved:false,finalSaved:false});
  function getDraft(id){
    const raw=drafts()[id], defaultsFor=defaults(id);
    if(!raw?.trial||!phases.includes(raw.phase))return defaultsFor;
    const s={...defaultsFor,...raw,id};
    s.x=clamp(s.x,-55,55);s.y=clamp(s.y,-48,48);
    s.attempts=clamp(Math.round(s.attempts),0,100);s.count=clamp(Math.round(s.count),0,4);
    s.trial={x:clamp(s.trial.x,-55,55),y:clamp(s.trial.y,-48,48)};
    s.retakes=(Array.isArray(raw.retakes)?raw.retakes:[]).slice(0,maxRetakes).filter(row=>row&&Number.isFinite(row.x)&&Number.isFinite(row.y)).map(row=>({x:clamp(row.x,-55,55),y:clamp(row.y,-48,48),saved:row.saved===true}));
    s.activeSample=clamp(Math.round(raw.activeSample),0,s.retakes.length);
    s.order=Array.isArray(s.order)&&s.order.length===4&&order.every(n=>s.order.includes(n))?s.order:[...order];
    s.paper=Object.hasOwn(papers,s.paper)?s.paper:defaultsFor.paper;
    s.colors=defaultsFor.colors.map((c,i)=>paletteValue(raw.colors?.[i],c));
    s.stamp=Object.hasOwn(stamps,s.stamp)?s.stamp:'none';
    s.variant=Object.hasOwn(variants,s.variant)?s.variant:'image';
    return s;
  }
  function getDrafts(){return Object.keys(names).map(getDraft).filter(d=>d.trial&&d.date&&(d.phase!=='finish'||!d.finalSaved)).map(d=>({id:d.id,title:names[d.id],date:d.date,phase:d.phase,route:route(d.id)})).sort((a,b)=>b.date.localeCompare(a.date));}
  const seed=i=>((Math.sin(i*91.793+12.5)*14219.532)%1+1)%1;
  function surface(c,wood,paper){
    c.fillStyle=wood?'#805039':paper;c.fillRect(0,0,W,H);
    c.fillStyle=wood?'#f3bd8530':'#5231191c';for(let i=0;i<850;i++)c.fillRect(seed(i+100)*W,seed(i+1530)*H,1+seed(i+3186)*1.5,1);
    if(wood)for(let i=0;i<30;i++){
      const y=i*13+seed(i)*5;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(185,y+23,318,y-15,W,y+7);c.strokeStyle=i%2?'#542d1e54':'#bc815736';c.lineWidth=1.4;c.stroke();
    }
  }
  function target(c,x,y,color){
    c.lineWidth=2;c.strokeStyle=color;c.beginPath();c.moveTo(x-7,y);c.lineTo(x+7,y);c.moveTo(x,y-7);c.lineTo(x,y+7);c.stroke();
  }
  function paint(canvas,id,opts={}){
    const c=canvas?.getContext('2d');if(!c)return;
    id=byId(id);
    const {layers=order,paper='#f7e8c8',offset={x:0,y:0},wood=false,colors,hint=false,mark=false,stamp='none'}=opts;
    c.save();c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.clearRect(0,0,W,H);surface(c,wood,paper);
    for(const n of layers){
      if(!order.includes(n))continue;
      c.save();if(wood){c.translate(W,0);c.scale(-1,1);}if(n===2)c.translate(offset.x||0,offset.y||0);
      window.Workshop?.paintLayer(c,id,n,wood,colors?.[n-1]);c.restore();
    }
    if(mark){
      if(hint){
        c.setLineDash([5,4]);c.strokeStyle='#355343aa';c.lineWidth=1.6;c.beginPath();c.moveTo(57,12);c.lineTo(57,80);c.moveTo(19,45);c.lineTo(102,45);c.stroke();c.setLineDash([]);
      }
      target(c,57,45,ink);target(c,57+(offset.x||0),45+(offset.y||0),'#a92e27');
    }
    if(Object.hasOwn(stamps,stamp)&&stamp!=='none'){
      c.translate(426,282);c.rotate(-.08);c.strokeStyle='#a92e27';c.fillStyle='#a92e27';c.lineWidth=1.5;c.strokeRect(0,0,28,30);c.strokeRect(2.8,2.8,22.4,24.4);c.textAlign='center';c.textBaseline='middle';c.font='bold 11px SimSun, serif';c.fillText(stamp[0],14,9.5);c.fillText(stamp[1],14,20);
    }
    c.restore();
  }
  const canvas=(id,desc,cls='')=>`<canvas id="${id}" class="${cls}" width="${W}" height="${H}" role="img" aria-label="${desc}">${desc}</canvas>`;
  const btn=(act,text,soft=false,attr='')=>`<button type="button" class="fy-btn${soft?' soft':''}" data-pr-action="${act}"${attr}>${text}</button>`;
  const select=(id,values,current)=>`<select id="${id}">${Object.keys(values).map(k=>`<option value="${k}"${k===current?' selected':''}>${values[k]}</option>`).join('')}</select>`;
  const soundKey='fengyin.v1.practice-feedback';
  let audio;
  function feedback(kind){
    const pref=read(soundKey,{});
    if(pref?.touch)try{navigator.vibrate?.(kind==='reveal'?32:15);}catch{}
    if(!pref?.sound)return;
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return;
      audio=audio||new Audio();if(audio.state==='suspended')audio.resume().catch(()=>{});
      const n=audio.createBuffer(1,Math.floor(audio.sampleRate*.18),audio.sampleRate), data=n.getChannelData(0);
      for(let i=0;i<data.length;i++){const t=i/data.length;data[i]=(seed(i)-.5)*Math.sin(Math.PI*t)*Math.exp(-2.2*t);}
      const b=audio.createBufferSource(), filter=audio.createBiquadFilter(), gain=audio.createGain();
      b.buffer=n;filter.type='lowpass';filter.frequency.value=kind==='reveal'?1800:800;gain.gain.value=.18;b.connect(filter).connect(gain).connect(audio.destination);b.start();
    }catch{}
  }
  function imageFor(s,trial=false,large=false){
    const c=document.createElement('canvas'), sample=document.createElement('canvas');
    const variant=trial?'image':s.variant,scale=large?2:1, offset=trial?s.trial:{x:0,y:0}, stamp=trial?'none':s.stamp;
    sample.width=W*scale;sample.height=H*scale;
    paint(sample,s.id,{layers:s.order,paper:s.paper,colors:s.colors,offset,stamp});
    if(variant==='image')return sample.toDataURL('image/png');
    const w=variant==='card'?768:540,h=462,ctx=c.getContext('2d');
    c.width=w*scale;c.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);
    ctx.fillStyle='#f7f5ef';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#b69a65';ctx.strokeRect(13,13,w-26,h-26);
    ctx.drawImage(sample,30,30,W,H);
    ctx.fillStyle=ink;ctx.font='bold 28px SimSun, serif';
    ctx.fillText(names[s.id],variant==='card'?547:30,variant==='card'?126:420);
    ctx.fillStyle='#695b49';ctx.font='15px Microsoft YaHei, sans-serif';
    if(variant==='card'){
      ctx.fillText('凤印工坊',548,160);ctx.fillText('凤翔木版年画 · 教学印张',548,190);
      ctx.beginPath();ctx.moveTo(547,236);ctx.lineTo(730,236);ctx.moveTo(547,280);ctx.lineTo(730,280);ctx.moveTo(547,324);ctx.lineTo(730,324);ctx.stroke();
      ctx.fillText('留给收信人的话',548,360);
    }else ctx.fillText('凤印工坊 · 教学印张',335,418);
    return c.toDataURL('image/png');
  }
  function render(parts,mount){
    const id=byId(parts[2]), s=getDraft(id);
    const mark=name=>window.PersonalExtra?.mark?.(name);
    const notice=msg=>window.FY?.notify?.(msg);
    const activeOffset=m=>clamp(m,-55,55);
    let statusMessage='', focusNext='', drag=null;
    const remember=(announce=false)=>{
      if(!s.trial)return false;
      s.date=new Date().toISOString();const old=drafts();old[id]=s;
      const saved=write(key,old);if(announce)notice(saved?'练习已留在本机':'无法保存草稿，浏览器存储不可用');return saved;
    };
    const drawPreview=(layers,opts={})=>paint(find('#pr-board'),id,{layers,colors:s.colors,paper:s.paper,...opts});
    const find=sel=>mount.querySelector(sel);
    const activeSample=()=>s.activeSample===0?s.trial:s.retakes[s.activeSample-1];
    const sampleTitle=()=>s.activeSample===0?'首次试印':`第 ${s.activeSample+1} 张试印`;
    const samplesPanel=()=>{
      if(!s.trial)return '';
      const sample=activeSample(),canAdd=s.phase==='register'&&s.retakes.length<maxRetakes;
      const picker=`<label class="pr-sample-picker" for="pr-sample">回看样张<select id="pr-sample">${[s.trial,...s.retakes].map((p,i)=>`<option value="${i}"${i===s.activeSample?' selected':''}>${i===0?'首次试印':`第 ${i+1} 张试印`} · 横 ${p.x} / 纵 ${p.y}</option>`).join('')}</select></label>`;
      return `<details class="pr-video pr-samples"${s.activeSample?' open':''}><summary>试印记录 · ${s.retakes.length+1} 张</summary><p class="fy-note">把不同的对版位置印下来，就能回看朱红落在哪儿。这里最多留存 ${maxRetakes+1} 张；已经存入印匣的样张不会随练习重开而清除。</p>${picker}<figure class="pr-mini">${canvas('pr-sample-preview','选中试印样')}<figcaption id="pr-sample-caption" aria-live="polite">${sampleTitle()} · 横 ${sample.x} / 纵 ${sample.y}</figcaption></figure><div class="fy-actions">${canAdd?btn('retake','按当前位置再印一张',true):''}${s.activeSample>0?btn('save-retake',sample.saved?'这张已收录':'收录这张试印',true,sample.saved?' disabled':''):''}</div></details>`;
    };
    const stageLabel={register:s.trial?'对准朱红版':'先印一张错位样',print:'逐版套印',finish:'一纸成画'};
    const lead=()=>s.phase==='register'?(s.trial?'拖动展台上的纸，也可使用方向键或微调按钮。墨线的黑色版标不动，红色版标随纸移动。':'朱红版目前与线版错开。先印一张，看看未对版会留下怎样的印痕。'):s.phase==='print'?'每压印一次，纸上只增加一块版的印迹。请留意它填进了哪个区域。':'拖动比较尺，回看第一次的错位，找出重合处的变化。';
    const stages=()=>`<ol class="fy-ws-steps pr-steps" aria-label="试印练习进度">${['对版试印','逐版套印','揭纸收印'].map((l,i)=>`<li${phases[i]===s.phase?' aria-current="step"':''}>${l}</li>`).join('')}</ol>`;
    const chapter=()=>`<details class="pr-video"><summary>看原有展厅工艺短片</summary><figure><video src="media/craft-story.mp4" poster="images/rubbing.jpg" controls muted playsinline preload="none" aria-label="凤翔木版年画工艺图文演示"></video><figcaption>工艺图文演示，字幕内嵌。可暂停对照画稿、制版与印张。</figcaption></figure></details>`;
    const settings=()=>{
      const pref=read(soundKey,{});
      return `<details class="pr-video"><summary>声音与触感</summary><label class="pr-check"><input type="checkbox" data-pr-pref="sound"${pref?.sound?' checked':''}> 轻微压印声</label><label class="pr-check"><input type="checkbox" data-pr-pref="touch"${pref?.touch?' checked':''}> 压印轻触反馈（可用设备）</label><p class="fy-note">默认关闭；不影响练习步骤。</p></details>`;
    };
    const experiments=()=>`<details class="pr-video"${s.experiment?' open':''}><summary>印刷实验台</summary><label class="pr-check"><input id="pr-experiment" type="checkbox"${s.experiment?' checked':''}> 自选纸色、颜料与版序</label>${s.experiment?`<p class="fy-note">此处可改变教学设定，实际制法以具体工艺资料为准。设置会用于这次试印和成画。</p><div class="pr-field"><label for="pr-paper">选纸</label>${select('pr-paper',papers,s.paper)}</div><div class="pr-colors">${s.colors.map((c,i)=>`<label>${layerNames[i+1]} <input type="color" value="${c}" data-pr-color="${i}"></label>`).join('')}</div><ol class="pr-colororder" aria-label="套印顺序">${s.order.map((n,i)=>`<li><span>${layerNames[n]}</span>${i?btn('up:'+n,'前移',true,` aria-label="${layerNames[n]}前移"`):'<small>首版</small>'}</li>`).join('')}</ol>`:''}</details>`;
    const trialTools=()=>`<p class="pr-offset" id="pr-offset"><span aria-hidden="true">十</span> 横向 <strong>0</strong><span> / </span>纵向 <strong>0</strong></p><div class="fy-ws-nudge pr-nudge" aria-label="纸张微调">${[['up','↑','向上移动'],['left','←','向左移动'],['right','→','向右移动'],['down','↓','向下移动']].map(([d,c,l])=>`<button type="button" data-action="${d}" data-pr-action="${d}" aria-label="${l}">${c}</button>`).join('')}</div><p class="fy-note"${s.attempts<2?' hidden':''}>找一下左上角的两个十字，把红色标记移到墨色标记上。参考虚线已出现。</p>`;
    const registerContent=()=>`<div class="fy-ws-layout"><figure class="fy-ws-board${s.trial?' fy-ws-wood':''}">${canvas('pr-board',s.trial?'墨色与朱红版标的对齐台':'尚未对版的墨线与朱红')}<figcaption>${s.trial?'对版台 · 让红色十字叠在墨色十字上':'待试印 · 朱红偏离墨线'}</figcaption></figure><div class="fy-ws-aside"><strong class="fy-ws-cap">${s.trial?'对好位置，再印':'先观察，后动手'}</strong>${s.trial?`${trialTools()}<div class="fy-actions">${btn('check','检查对版')}</div>`:`<p>辨认朱红色块和墨色轮廓。等样张印出后，再移动纸张寻找正确位置。</p><div class="fy-actions">${btn('trial','压印一张试样')}</div>`}<p class="pr-status" role="status">${statusMessage}</p></div></div>${s.trial?`<details class="pr-video"><summary>查看首次试印样</summary><figure class="pr-mini">${canvas('pr-first','首次试印：朱红版与墨线偏移')}<figcaption>这是对版前留下的第一张试印，可收进印匣。</figcaption></figure>${btn('save-trial',s.trialSaved?'试印样已留存':'保存这张试印样',true,s.trialSaved?' disabled':'')}</details>`:experiments()}`;
    const pressContent=()=>`<div class="fy-ws-layout"><figure class="fy-ws-board">${canvas('pr-board','逐版套印的纸面预览')}<figcaption>套印中的印张 · 本次顺序为${s.experiment?'实验设定':'教学示例'}</figcaption></figure><div class="fy-ws-aside"><strong class="fy-ws-cap">${s.count===4?'四版完成':'下一版 · '+layerNames[s.order[s.count]]}</strong><ol class="pr-colororder">${s.order.map((n,i)=>`<li><span><i style="--pigment:${n?s.colors[n-1]:ink}"></i>${layerNames[n]}</span><small>${i<s.count?'已印':i===s.count?'待印':'稍后'}</small></li>`).join('')}</ol><progress class="fy-progress" aria-label="已套印色版" value="${s.count}" max="4"></progress><p class="pr-status" role="status">${statusMessage||`已套印 ${s.count} / 4 版`}</p><div class="fy-actions">${s.count===4?btn('reveal','揭纸看成画'):btn('press',`压印${layerNames[s.order[s.count]]}`)}</div></div></div>`;
    const finishContent=()=>`<div class="fy-ws-layout"><div class="fy-ws-board pr-compare"><div class="pr-stack">${canvas('pr-board','对准后的印样')}${canvas('pr-compare-before','第一次朱红版错位的试印样','pr-compare-before')}<span class="pr-split" aria-hidden="true"></span></div><div class="pr-compare-labels"><span>初次试印</span><span id="pr-comparison-label">对版成画</span></div><label for="pr-compare">拖动比较尺</label><input id="pr-compare" type="range" min="0" max="100" value="42" aria-label="初印与成画的比较位置"><label class="pr-check"><input id="pr-isolate" type="checkbox"> 只比较墨线和朱红</label></div><div class="fy-ws-aside"><strong class="fy-ws-cap">${names[id]}</strong><p>观察朱红有无溢出墨线。只比较同样两层时，颜色是否对准更容易看清。</p><div class="pr-field"><label for="pr-stamp">个人印章</label>${select('pr-stamp',stamps,s.stamp)}</div><div class="pr-field"><label for="pr-variant">输出样式</label>${select('pr-variant',variants,s.variant)}</div><div class="fy-actions">${btn('save-final',s.finalSaved?'成画已收印':'保存成画',false,s.finalSaved?' disabled':'')}${btn('download','下载 PNG',true)}${btn('save-trial',s.trialSaved?'试印样已留存':'另存试印样',true,s.trialSaved?' disabled':'')}<a class="fy-textlink" href="#/library">查看印匣</a></div><p class="pr-status" role="status">${statusMessage}</p></div></div>`;
    function syncRegister(){
      drawPreview([2,0],{offset:s.trial?{x:s.x,y:s.y}:{x:22,y:-15},mark:!!s.trial,hint:s.attempts>=2,wood:false});
      const offset=find('#pr-offset');if(offset){const [x,y]=offset.querySelectorAll('strong');x.textContent=`${s.x>0?'+':''}${s.x}`;y.textContent=`${s.y>0?'+':''}${s.y}`;}
    }
    function updateCompare(){
      const isolate=find('#pr-isolate')?.checked;
      drawPreview(isolate?[2,0]:s.order,{stamp:isolate?'none':s.stamp});
      const label=find('#pr-comparison-label');if(label)label.textContent=isolate?'对准墨线和朱红':'对版成画';
      paint(find('#pr-compare-before'),id,{layers:[2,0],paper:s.paper,colors:s.colors,offset:activeSample()});
      find('#pr-compare-before')?.setAttribute('aria-label',`${sampleTitle()}的朱红版与墨线`);
      const left=find('.pr-compare-labels span');if(left)left.textContent=sampleTitle();
    }
    function display(){
      mount.innerHTML=`<section class="fy-page fy-ws pr-practice"><header class="fy-ws-head"><div class="fy-eyebrow">凤印工坊 · 套色练习</div><h1>${s.phase==='register'?(s.trial?'对准两块版的版标':stageLabel.register):stageLabel[s.phase]}</h1><p>${lead()}</p></header><nav class="fy-ws-tabs pr-choices" aria-label="选择教学图样">${Object.keys(names).map(k=>`<a class="fy-btn soft" href="${route(k)}"${k===id?' aria-current="page"':''}>${names[k]}</a>`).join('')}</nav>${stages()}${s.phase==='register'?registerContent():s.phase==='print'?pressContent():finishContent()}<div class="pr-material">${chapter()}${settings()}</div><div class="fy-actions pr-footer"><a class="fy-textlink" href="#/topic/printing">阅读套印工艺</a><a class="fy-textlink" href="#/workshop/classic">自由刻印</a>${s.trial?btn('draft','保留当前练习',true)+`<details class="pr-reset"><summary>重开这次练习</summary><p>重开会清除这幅图的练习进度。已经存入印匣的作品会保留。</p>${btn('reset','确认重开',true)}</details>`:''}</div><p class="fy-ws-note">${names[id]}为原创教学图样，版次和配色用于演示，不是馆藏原版复刻。</p></section>`;
      const section=find('.pr-practice');
      find('.pr-material').insertAdjacentHTML('beforebegin',samplesPanel());
      find('.pr-material').insertAdjacentHTML('beforebegin',window.FieldMedia?.stagePanel(s.phase==='print'?'press':s.phase)||'');
      if(activeSample())paint(find('#pr-sample-preview'),id,{layers:[2,0],paper:s.paper,colors:s.colors,offset:activeSample()});
      section.addEventListener('click',click);
      section.addEventListener('change',change);
      if(s.phase==='register'){
        syncRegister();
        if(s.trial){
          paint(find('#pr-first'),id,{layers:[2,0],paper:s.paper,colors:s.colors,offset:s.trial});
          const board=find('#pr-board');board.tabIndex=0;board.classList.add('can-register');board.setAttribute('aria-describedby','pr-offset');
          board.addEventListener('keydown',e=>{const d={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[e.key];if(d){e.preventDefault();nudge(d,e.shiftKey?4:1);}});
          board.addEventListener('pointerdown',e=>{if(e.button!==0||drag)return;e.preventDefault();board.focus({preventScroll:true});board.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,startX:s.x,startY:s.y};});
          board.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;const r=board.getBoundingClientRect();s.x=activeOffset(drag.startX+Math.round((e.clientX-drag.x)*W/r.width));s.y=clamp(drag.startY+Math.round((e.clientY-drag.y)*H/r.height),-48,48);syncRegister();});
          const stop=e=>{if(drag?.id===e.pointerId){drag=null;remember();}};
          board.addEventListener('pointerup',stop);board.addEventListener('pointercancel',stop);board.addEventListener('lostpointercapture',stop);
        }
      }else if(s.phase==='print')drawPreview(s.order.slice(0,s.count));
      else{
        updateCompare();
        find('#pr-compare').addEventListener('input',e=>find('.pr-stack').style.setProperty('--split',`${+e.target.value}%`));
      }
      if(focusNext){find(focusNext)?.focus({preventScroll:true});focusNext='';}
    }
    function nudge(d,amount=1){
      const [x,y]={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[d];
      s.x=activeOffset(s.x+x*amount);s.y=clamp(s.y+y*amount,-48,48);syncRegister();remember();
    }
    function updateObservation(){
      s.finalSaved=false;remember();updateCompare();
      const b=find('[data-pr-action=save-final]');b.disabled=false;b.textContent='保存成画';
    }
    function change(e){
      const el=e.target;
      if(el.id==='pr-experiment'){
        s.experiment=el.checked;
        if(!s.experiment){const d=defaults(id);s.paper=d.paper;s.colors=d.colors;s.order=d.order;}
        focusNext='#pr-experiment';display();
      }else if(el.id==='pr-paper'&&Object.hasOwn(papers,el.value)){s.paper=el.value;syncRegister();}
      else if(el.matches('[data-pr-color]')){const i=+el.dataset.prColor;s.colors[i]=paletteValue(el.value,baseColors[id][i]);syncRegister();}
      else if(el.id==='pr-isolate')updateCompare();
      else if(el.id==='pr-sample'){
        s.activeSample=clamp(Math.round(Number(el.value)),0,s.retakes.length);
        const details=find('.pr-samples'),p=activeSample();
        paint(find('#pr-sample-preview'),id,{layers:[2,0],paper:s.paper,colors:s.colors,offset:p});
        find('#pr-sample-caption').textContent=`${sampleTitle()} · 横 ${p.x} / 纵 ${p.y}`;
        details.querySelector('[data-pr-action=save-retake]')?.remove();
        if(s.activeSample)details.querySelector('.fy-actions').insertAdjacentHTML('beforeend',btn('save-retake',p.saved?'这张已收录':'收录这张试印',true,p.saved?' disabled':''));
        if(s.phase==='finish')updateCompare();remember();
      }
      else if(el.id==='pr-stamp'&&Object.hasOwn(stamps,el.value)){s.stamp=el.value;updateObservation();}
      else if(el.id==='pr-variant'&&Object.hasOwn(variants,el.value)){s.variant=el.value;updateObservation();}
      else if(el.matches('[data-pr-pref]')){
        const prev=read(soundKey,{});if(!write(soundKey,{...prev,[el.dataset.prPref]:el.checked}))notice('无法保存设备反馈设置');
        if(el.checked)feedback('press');
      }
    }
    function click(e){
      const b=e.target.closest('[data-pr-action]');if(!b)return;
      const a=b.dataset.prAction;
      if(a==='trial'){
        s.trial={x:s.x,y:s.y};statusMessage='试样已印出。现在把版标对准。';mark('layers');remember();feedback('press');focusNext='#pr-board';display();
      }else if(a==='retake'&&s.phase==='register'&&s.trial&&s.retakes.length<maxRetakes){
        s.retakes.push({x:s.x,y:s.y,saved:false});s.activeSample=s.retakes.length;statusMessage=`${sampleTitle()}已记录。`;remember();feedback('press');focusNext='#pr-sample';display();
      }else if(a==='save-retake'&&s.activeSample>0&&activeSample()&&!activeSample().saved){
        try{const sample=activeSample(),image=document.createElement('canvas');image.width=W;image.height=H;
          paint(image,id,{layers:[2,0],paper:s.paper,colors:s.colors,offset:sample});
          const stored=window.FY?.savePrint({title:`${names[id]} · ${sampleTitle()}`,image:image.toDataURL('image/png'),kind:'trial',design:id});
          if(stored){sample.saved=true;remember();b.disabled=true;b.textContent='这张已收录';}
        }catch{notice('暂时无法保存这张试印。');}
      }else if(['up','down','right','left'].includes(a))nudge(a);
      else if(a==='check'){
        if(Math.abs(s.x)<=2&&Math.abs(s.y)<=2){s.x=s.y=0;s.phase='print';mark('register');statusMessage='对版完成，开始分版套色。';focusNext='[data-pr-action=press]';}
        else{s.attempts++;statusMessage=s.attempts===1?'版标还没重合。试着再靠近一点。':'版标还没重合。跟着虚线移动，让两个十字交叠。';focusNext='[data-pr-action=check]';}
        remember();display();
      }else if(a==='press'&&s.count<4){
        const n=s.order[s.count++];statusMessage=`${layerNames[n]}已印到纸上。已完成 ${s.count} / 4 版。`;feedback('press');remember();focusNext=`[data-pr-action=${s.count===4?'reveal':'press'}]`;display();
      }else if(a==='reveal'&&s.count===4){
        s.phase='finish';statusMessage='套印完成。';mark('print');feedback('reveal');remember();focusNext='#pr-compare';display();
      }else if(a==='draft')remember(true);
      else if(a==='reset'){
        const old=drafts();delete old[id];if(!write(key,old))notice('本机存储不可用');
        Object.assign(s,defaults(id));statusMessage='';display();
      }else if(a.startsWith('up:')&&!s.trial){
        const i=s.order.indexOf(Number(a.slice(3)));if(i>0){[s.order[i-1],s.order[i]]=[s.order[i],s.order[i-1]];focusNext=i>1?`[data-pr-action="${a}"]`:'#pr-paper';display();}
      }else if(a==='save-trial'||a==='save-final'){
        const trial=a==='save-trial';
        try{
          const saved=window.FY?.savePrint({title:`${names[id]} · ${trial?'首次试印样':'套色成画'}`,image:imageFor(s,trial),kind:trial?'trial':'finished',route:route(id),design:id});
          if(saved){if(trial)s.trialSaved=true;else s.finalSaved=true;remember();b.disabled=true;b.textContent=trial?'试印样已留存':'成画已收印';}
        }catch{notice('暂时无法保存，可直接下载印张。');}
      }else if(a==='download'){
        const link=document.createElement('a');link.download=`凤印-${names[id]}-${variants[s.variant]}.png`;link.href=imageFor(s,false,true);mount.append(link);link.click();link.remove();
      }
    }
    display();return true;
  }
  window.PracticeExtra={names,layers:layerNames,paint,render,getDrafts};
})();
