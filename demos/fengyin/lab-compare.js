(() => {
  'use strict';
  const W=480,H=352,key='fengyin.v1.color-lab',baseOrder=[1,2,3,0];
  const designs={fish:'莲鱼有余',peony:'牡丹报喜',fruit:'石榴纳福'};
  const layers=['墨线版','赭色版','朱色版','绿色版'];
  const papers={'#f7e8c8':'暖米纸','#fff6e2':'素白纸','#ecd2b3':'浅赭纸'};
  const colors={fish:['#d48f2f','#b83d29','#47715a'],peony:['#db9b35','#b73538','#3c7057'],fruit:['#e5a547','#b83a2b','#487151']};
  const palettes=[
    [['#d48f2f','赭黄'],['#e1ac55','浅金'],['#b97d47','茶褐'],['#ba5e42','暖陶']],
    [['#b83d29','朱红'],['#8e372f','枣红'],['#e67455','淡朱'],['#9b4865','胭脂']],
    [['#47715a','墨绿'],['#698560','松绿'],['#3e6e78','石青'],['#8c9360','草青']]
  ];
  const cases={offset:{label:'对版偏移',tip:'只改变乙样的朱色版位置。先看色块有没有跑出墨线，再把横向和纵向调到零。'},paper:{label:'换纸效果',tip:'两张样的色版相同，只换一张纸，观察留白和边缘观感。这里模拟纸色，未模拟真实纸张吸墨。'},order:{label:'叠色顺序',tip:'两张样用同样的纸和颜料，只交换叠印顺序。观察重合处上层颜色怎样盖住下层。'},same:{label:'从相同条件开始',tip:'先保持其他条件相同，只改一项，比较前后。也可以关掉某一版，单看它留下的位置。'}};
  const fresh=id=>({paper:Object.keys(papers)[0],colors:[...colors[id]],x:0,y:0,order:[...baseOrder],visible:[0,1,2,3]});
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,Number.isFinite(+n)?Math.round(+n):0));
  const copy=x=>({...x,colors:[...x.colors],order:[...x.order],visible:[...x.visible]});
  const labelFor=(value,index,id)=>palettes[index].find(([hex])=>hex===value)?.[1]||(value===colors[id][index]?'原教学配色':'');
  const safeSide=(id,raw={})=>{
    const side=fresh(id);if(!raw||typeof raw!=='object')return side;
    if(Object.hasOwn(papers,raw.paper))side.paper=raw.paper;
    side.colors=side.colors.map((hex,i)=>palettes[i].some(([value])=>value===raw.colors?.[i])?raw.colors[i]:hex);
    side.x=clamp(raw.x,-42,42);side.y=clamp(raw.y,-36,36);
    if(Array.isArray(raw.order)&&raw.order.length===4&&baseOrder.every(i=>raw.order.includes(i)))side.order=[...raw.order];
    if(Array.isArray(raw.visible))side.visible=baseOrder.filter(i=>raw.visible.includes(i));
    return side;
  };
  function initial(){
    const state={id:'fish',view:'side',split:50,selected:'offset',sides:[fresh('fish'),fresh('fish')]};
    state.sides[1].x=16;state.sides[1].y=-10;
    try{
      const raw=JSON.parse(localStorage.getItem(key));
      if(raw&&Object.hasOwn(designs,raw.id))return {id:raw.id,view:raw.view==='split'?'split':'side',split:clamp(raw.split??50,0,100),selected:Object.hasOwn(cases,raw.selected)?raw.selected:'custom',sides:[safeSide(raw.id,raw.sides?.[0]),safeSide(raw.id,raw.sides?.[1])]};
    }catch{}
    return state;
  }
  const btn=(action,text,attr='')=>`<button class="fy-btn soft" type="button" data-lab-action="${action}" ${attr}>${text}</button>`;
  const options=(set,value)=>Object.entries(set).map(([v,t])=>`<option value="${v}"${v===value?' selected':''}>${t}</option>`).join('');
  function proof(canvas,id,side){window.PracticeExtra.paint(canvas,id,{layers:side.order.filter(n=>side.visible.includes(n)),paper:side.paper,colors:side.colors,offset:{x:side.x,y:side.y}});}

  function render(mount){
    if(!window.PracticeExtra?.paint){mount.innerHTML='<section class="fy-page"><h1>套色对照台</h1><p>教学印样暂未载入。</p><a class="fy-btn" href="#/workshop">返回工坊</a></section>';return;}
    const state=initial();
    const get=sel=>mount.querySelector(sel), all=sel=>Array.from(mount.querySelectorAll(sel));
    const store=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{}};
    const say=msg=>{get('.cl-status').textContent=msg;};
    const canvas=(side,type)=>`<canvas width="${W}" height="${H}" role="img" data-lab-canvas="${side}" aria-label="${side===0?'甲样':'乙样'}的${type}"></canvas>`;
    const card=(index,side)=>`<section class="fy-panel cl-controls" data-lab-side="${index}" aria-labelledby="cl-controls-${index}"><header class="cl-controls-head"><h2 id="cl-controls-${index}">${index===0?'甲样':'乙样'}设置</h2>${btn('reset','还原这一张',`data-proof="${index}"`)}</header>
      <label class="cl-field">承印纸<select data-lab-opt="paper">${options(papers,side.paper)}</select></label>
      <div class="cl-pigments">${side.colors.map((value,i)=>{const entries=Object.fromEntries(palettes[i]);if(!Object.hasOwn(entries,colors[state.id][i]))entries[colors[state.id][i]]='原教学配色';return `<label class="cl-field">${layers[i+1]}颜色<select data-lab-opt="${'ink'+i}">${options(entries,value)}</select></label>`;}).join('')}</div>
      <fieldset class="cl-offsets"><legend>朱色版位置</legend>${[['x','横向',42],['y','纵向',36]].map(([k,name,max])=>`<label class="cl-field">${name}<span class="cl-range"><input data-lab-opt="${k}" type="range" min="${-max}" max="${max}" value="${side[k]}"><output data-lab-value="${k}">${side[k]}</output></span></label>`).join('')}</fieldset>
      <fieldset class="cl-plates"><legend>印版与叠印次序</legend><ol>${side.order.map((n,i)=>`<li><label><input type="checkbox" data-lab-opt="plate" value="${n}"${side.visible.includes(n)?' checked':''}>${layers[n]}</label><div>${i?btn('up','前移',`data-proof="${index}" data-plate="${n}" aria-label="${layers[n]}前移"`):'<small>首版</small>'}${i<3?btn('down','后移',`data-proof="${index}" data-plate="${n}" aria-label="${layers[n]}后移"`):''}</div></li>`).join('')}</ol></fieldset>
    </section>`;
    function renderCards(){get('.cl-settings').innerHTML=state.sides.map((s,i)=>card(i,s)).join('');}
    function syncSplit(){get('.cl-overlap').style.setProperty('--cl-split',`${state.split}%`);get('.cl-split-value').textContent=`甲样 ${state.split}%`;}
    function sync(){
      all('canvas[data-lab-canvas]').forEach(node=>{const i=+node.dataset.labCanvas;proof(node,state.id,state.sides[i]);});
      get('.cl-pair').hidden=state.view==='split';get('.cl-overlay').hidden=state.view!=='split';
      syncSplit();
      all('[data-lab-view]').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.labView===state.view)));
      all('[data-lab-case]').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.labCase===state.selected)));
      get('.cl-tip').textContent=(cases[state.selected]||cases.same).tip;
      all('.cl-summary').forEach((node,i)=>{const s=state.sides[i];node.textContent=`${papers[s.paper]} · ${s.visible.length} 版 · 横 ${s.x} / 纵 ${s.y}`;});
    }
    function preset(type){
      state.selected=type;state.sides=[fresh(state.id),fresh(state.id)];
      const b=state.sides[1];
      if(type==='offset'){b.x=16;b.y=-10;}else if(type==='paper'){b.paper='#ecd2b3';}else if(type==='order'){b.order=[0,3,2,1];}
      renderCards();sync();store();say(`${cases[type].label}已载入。`);
    }
    function download(){
      const sheet=document.createElement('canvas');sheet.width=1160;sheet.height=640;
      const ctx=sheet.getContext('2d');ctx.fillStyle='#f7f5ef';ctx.fillRect(0,0,sheet.width,sheet.height);
      ctx.strokeStyle='#b69a65';ctx.strokeRect(21,21,1118,598);
      ctx.fillStyle='#a92e27';ctx.font='bold 34px SimSun, serif';ctx.fillText('凤印 · 套色对照台',50,81);
      ctx.fillStyle='#352a21';ctx.font='20px Microsoft YaHei, sans-serif';ctx.fillText(designs[state.id]+' / 教学印样',50,118);
      state.sides.forEach((s,i)=>{
        const pic=document.createElement('canvas');pic.width=W*2;pic.height=H*2;proof(pic,state.id,s);
        const x=i===0?50:592;ctx.drawImage(pic,x,146,518,380);
        ctx.fillText(`${i===0?'甲样':'乙样'} · ${papers[s.paper]} · 横 ${s.x} / 纵 ${s.y}`,x,557);
        ctx.font='15px Microsoft YaHei, sans-serif';ctx.fillText(s.order.filter(n=>s.visible.includes(n)).map(n=>n===0?layers[n]:labelFor(s.colors[n-1],n-1,state.id)+layers[n]).join('、')||'未启用印版',x,585);
        ctx.font='20px Microsoft YaHei, sans-serif';
      });
      const link=document.createElement('a');link.download=`凤印-${designs[state.id]}-套色对照.png`;link.href=sheet.toDataURL('image/png');mount.append(link);link.click();link.remove();say('对照印样已开始下载。');
    }
    mount.innerHTML=`<article class="fy-page cl-lab"><header class="fy-ws-head"><div class="fy-eyebrow">凤印工坊 · 色版实验</div><h1>套色对照台</h1><p>用同一个纹样印两张，摆在一起看。改一次纸色、版序或对版位置，看看印张上哪里变了。</p></header>
      <div class="fy-panel cl-config"><label class="cl-field">教学图样<select id="cl-design">${options(designs,state.id)}</select></label><div><p>从一个对照条件开始</p><div class="fy-actions cl-presets">${Object.entries(cases).map(([k,v])=>btn('preset',v.label,`data-lab-case="${k}" aria-pressed="false"`)).join('')}</div></div><p class="cl-tip fy-note"></p></div>
      <div class="fy-actions cl-visualtools" role="group" aria-label="对照方式">${btn('view','并排看','data-lab-view="side" aria-pressed="true"')}${btn('view','用滑尺比较','data-lab-view="split" aria-pressed="false"')}<button class="fy-btn" type="button" data-lab-action="download">下载对照 PNG</button></div>
      <div class="cl-pair">${[0,1].map(i=>`<figure class="cl-proof">${canvas(i,'对照印样')}<figcaption><strong>${i===0?'甲样':'乙样'}</strong><span class="cl-summary"></span></figcaption></figure>`).join('')}</div>
      <figure class="cl-overlay" hidden><div class="cl-overlap">${canvas(1,'比较底层')}${canvas(0,'比较顶层')}<span aria-hidden="true"></span></div><figcaption><span>左侧 · 甲样</span><span>右侧 · 乙样</span></figcaption><label class="cl-field" for="cl-split">比较滑尺<span class="cl-range"><input id="cl-split" type="range" min="0" max="100" value="${state.split}"><output class="cl-split-value"></output></span></label></figure>
      <div class="fy-actions cl-transfer">${btn('copy','把甲样设定复制到乙样','data-proof="0"')}${btn('copy','把乙样设定复制到甲样','data-proof="1"')}${btn('swap','交换两张样')}</div>
      <div class="cl-settings"></div><p class="cl-status fy-note" role="status" aria-live="polite"></p>
      <p class="fy-note">本台使用 App 自制教学纹样。其中的模拟显示顺序、纸色与套印偏移，未模拟吸墨、干燥、手工染填等实物效果。</p><div class="fy-actions"><a class="fy-textlink" href="#/workshop/print/${state.id}" id="cl-workshop">去做对应纹样的对版练习</a><a class="fy-textlink" href="#/lesson/color">看分版套色工艺</a></div></article>`;
    renderCards();sync();
    const host=get('.cl-lab');
    function change(e){
      const target=e.target;
      if(target.id==='cl-design'&&Object.hasOwn(designs,target.value)){state.id=target.value;safeLink();preset(Object.hasOwn(cases,state.selected)?state.selected:'same');return;}
      if(target.id==='cl-split'){state.split=clamp(target.value,0,100);syncSplit();if(e.type==='change')store();return;}
      const parent=target.closest('[data-lab-side]'),field=target.dataset.labOpt;if(!parent||!field)return;
      const i=+parent.dataset.labSide,s=state.sides[i];
      if(field==='plate'){const n=Number(target.value);s.visible=target.checked?[...new Set([...s.visible,n])]:s.visible.filter(x=>x!==n);}
      else if(field==='paper'&&Object.hasOwn(papers,target.value))s.paper=target.value;
      else if(/^ink[0-2]$/.test(field)){const p=Number(field[3]);if(labelFor(target.value,p,state.id))s.colors[p]=target.value;}
      else if(field==='x'||field==='y'){s[field]=clamp(target.value,field==='x'?-42:-36,field==='x'?42:36);parent.querySelector(`[data-lab-value="${field}"]`).textContent=s[field];}
      state.selected='custom';sync();store();
    }
    function safeLink(){get('#cl-workshop').setAttribute('href',`#/workshop/print/${state.id}`);}
    host.addEventListener('change',change);
    host.addEventListener('input',e=>{if(e.target.type==='range')change(e);});
    host.addEventListener('click',e=>{
      const b=e.target.closest('[data-lab-action]');if(!b)return;
      const a=b.dataset.labAction,p=Number(b.dataset.proof),n=Number(b.dataset.plate);
      if(a==='preset'){preset(b.dataset.labCase);return;}
      if(a==='view'){state.view=b.dataset.labView;sync();store();return;}
      if(a==='download'){try{download();}catch{say('暂时无法生成图片，请稍后重试。');}return;}
      if(a==='copy'){state.sides[1-p]=copy(state.sides[p]);say(p===0?'甲样设定已复制到乙样。':'乙样设定已复制到甲样。');}
      else if(a==='swap'){state.sides.reverse();say('两张样已交换。');}
      else if(a==='reset'){state.sides[p]=fresh(state.id);say(`${p===0?'甲样':'乙样'}已还原。`);}
      else if(a==='up'||a==='down'){const seq=state.sides[p].order,pos=seq.indexOf(n),to=pos+(a==='up'?-1:1);if(to<0||to>3)return;[seq[pos],seq[to]]=[seq[to],seq[pos]];say(`${layers[n]}已移到第 ${to+1} 版。`);}
      else return;
      state.selected='custom';renderCards();sync();store();
      if(a==='up'||a==='down'){const selector=`[data-proof="${p}"][data-plate="${n}"]`; (get(`${selector}[data-lab-action="${a}"]`)||get(selector))?.focus({preventScroll:true});}
      else if(a==='reset')get(`[data-lab-action="reset"][data-proof="${p}"]`)?.focus({preventScroll:true});
    });
  }
  window.ColorLab={render};
})();
