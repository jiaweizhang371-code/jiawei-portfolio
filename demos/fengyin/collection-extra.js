(() => {
  'use strict';
  const works = () => window.Explore?.artworks || [];
  const byId = id => works().find(work => work.id === id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const artLink = id => '#/art/' + id;
  const viewTags = {
    auspice:['贺岁祝愿','玫红','重复线纹'],
    tradition:['门户张贴','朱红','人物对照'],
    fish:['图像观察','墨绿','人物对照'],
    officials:['门户张贴','朱红','人物对照'],
    general:['门户张贴','朱红','人物对照'],
    themes:['戏曲叙事','朱红','人物对照'],
    liuhai:['贺岁祝愿','墨绿','重复线纹'],
    flowers:['贺岁祝愿','玫红','人物对照'],
    family:['日常生活','朱红','人物对照'],
    busy:['日常生活','玫红','人物对照'],
    children:['贺岁祝愿','墨绿','人物对照'],
    vase:['贺岁祝愿','朱红','重复线纹'],
    seasons:['贺岁祝愿','玫红','重复线纹'],
    butterfly:['贺岁祝愿','墨绿','重复线纹'],
    longevity:['贺岁祝愿','朱红','人物对照'],
    master:['贺岁祝愿','玫红','重复线纹']
  };
  const motifs = {
    auspice:[
      {label:'重复的鱼鳞',x:43,y:61,text:'交叠的弧线从鱼背排到鱼腹。试着找一找：靠近鱼头时，鳞纹的间距有什么变化？'},
      {label:'童子与鱼',x:54,y:34,text:'童子的双臂和身体与鱼相接。试着顺着深色轮廓分出谁在前、谁在后。'},
      {label:'鱼尾旁的装饰',x:21,y:36,text:'鱼尾及装饰形成一处抬起的曲线，和横过画面的鱼身形成反差。'}
    ],
    tradition:[
      {label:'左幅的长兵器',x:22,y:15,text:'看左幅人物双臂与兵器的线条，比较这些斜线怎样把视线带向画面上部。'},
      {label:'右幅的肩甲',x:79,y:27,text:'在厚重的深色外轮廓里寻找较细的衣甲细节，再与左幅对读。'}
    ],
    officials:[
      {label:'衣纹与边饰',x:35,y:62,text:'注意衣袖、下摆和衣缘的纹样密度。哪一段线条最容易把视线带到人物面部？'},
      {label:'两幅人物的呼应',x:69,y:38,text:'比较两人转身、持物与目光的方向，观察相近的构图怎样安排变化。'}
    ],
    vase:[
      {label:'枝条的方向',x:26,y:25,text:'花从瓶中向外伸展。沿枝条看一遍，再对照另一幅更细、更长的枝条。'},
      {label:'瓶身上的纹饰',x:73,y:60,text:'细密装饰集中于瓶身，枝叶间则有较多空白。疏密变化让瓶花不显得拥挤。'}
    ],
    butterfly:[
      {label:'飞蝶的动势',x:20,y:25,text:'从蝶翅轮廓与人物举手之间的空白入手，观察画面如何用相距很远的图形引导视线。'},
      {label:'衣褶与边缘',x:61,y:65,text:'深色轮廓把大色块分开，细一点的线留给衣饰、动作与边缘。'}
    ],
    seasons:[
      {label:'花叶的疏密',x:17,y:53,text:'看左侧花叶的轮廓与叠置方式，再去找画面右侧哪里使用了相似的组织方式。'}
    ]
  };
  const pairs = {
    tradition:{w:500,h:350,left:'左幅人物',right:'右幅人物'},
    officials:{w:824,h:753,left:'左幅人物',right:'右幅人物'},
    general:{w:1030,h:664,left:'原资料左幅',right:'原资料右幅'}
  };
  const practice = {
    auspice:{id:'fish',fit:'取鱼形与鳞纹作简化练习；没有复制这件原作的木版。'},
    master:{id:'fish',fit:'借童子抱鱼画面中的鱼形做简化练习；没有复制这件原作的木版。'},
    vase:{id:'peony',fit:'以另一种花卉图样对照观察线与色。原画中的菊、梅未被替换或改写。'},
    flowers:{id:'peony',fit:'以另一种花卉图样练习套印。教学牡丹并非本作品的梅、菊。'}
  };
  const compareKey = 'fy-compare-pair-v1';
  const marks = () => { try { const ids = JSON.parse(sessionStorage.getItem(compareKey)); if (Array.isArray(ids)) return ids.filter(id => byId(id)).slice(0,2); } catch {} return []; };
  const remember = ids => { try { sessionStorage.setItem(compareKey,JSON.stringify(ids)); } catch {} };
  const option = (value,label) => `<option value="${esc(value)}">${esc(label)}</option>`;
  const tagOptions = (values,label) => option('',label) + values.map(value => option(value,value)).join('');
  const workTitle = work => `<a href="${artLink(work.id)}"><strong>${esc(work.title)}</strong></a>`;
  const motifCards = [['auspice',0],['tradition',1],['vase',0],['butterfly',0]];
  const galleryView = `<div class="cx-filter-row" aria-label="更多藏品筛选">
    <label>图像来源<select data-cx-source></select></label><label>题材场景<select data-cx-scene></select></label>
    <label>画面色相<select data-cx-hue></select></label><label>形式特征<select data-cx-form></select></label>
    <button class="fy-btn soft" data-cx-reset type="button">重置附加筛选</button>
    <small>按图像所见作观察分类。色相与构图标签不用于判断原件颜料、工艺或用途。</small>
  </div>`;
  function compareHTML() {
    const options = works().map(work => option(work.id,work.title)).join('');
    return `<section class="cx-panel" id="cx-compare" aria-labelledby="cx-compare-heading">
      <header class="cx-section-head"><div class="fy-eyebrow">并读</div><h2 id="cx-compare-heading" tabindex="-1">作品比对台</h2><p>把两条线、两处着色和人物的方向放到一起看。自行选取的作品只作并读，不表示历史上的原配。</p></header>
      <div class="cx-quick" role="group" aria-label="预设比对">
        <button class="fy-btn soft" type="button" data-cx-preset="tradition,officials">不同门画</button>
        <button class="fy-btn soft" type="button" data-cx-preset="auspice,seasons">画面用色</button>
        <button class="fy-btn soft" type="button" data-cx-preset="flowers,vase">花卉纹样</button>
      </div>
      <div class="cx-compare-controls"><label>左侧作品<select data-cx-left>${option('','请选择')}${options}</select></label><label>右侧作品<select data-cx-right>${option('','请选择')}${options}</select></label>
      <label>观察角度<select data-cx-angle>${option('compose','构图与视线')}${option('color','用色与深浅')}${option('motif','纹样与线条')}</select></label></div>
      <p class="cx-observe" role="status" data-cx-tip></p><div class="cx-compare-grid" data-cx-views></div></section>`;
  }
  function galleryMotifs() {
    return `<section class="cx-panel" aria-labelledby="cx-motif-heading"><header class="cx-section-head"><div class="fy-eyebrow">看画笔记</div><h2 id="cx-motif-heading">纹样小图鉴</h2><p>从藏品局部出发，回到作品细看。这些是现有图源的局部展示。</p></header><div class="cx-motif-grid">${motifCards.map(([id,n]) => {
      const m = motifs[id][n], work = byId(id);
      return work ? `<a class="ex-artcard" href="${artLink(id)}?detail=${n+1}">
        <span class="cx-crop" style="--cx-x:${m.x}%;--cx-y:${m.y}%"><img src="${work.image}" alt="" loading="lazy"></span>
        <span class="ex-artdesc"><small>${esc(work.title)}</small><strong>${esc(m.label)}</strong></span></a>` : '';
    }).join('')}</div></section>`;
  }
  function renderGallery(mount) {
    const gallery = mount.querySelector('.ex-gallery');
    const grid = gallery?.querySelector('.ex-artgrid');
    if (!grid || gallery.querySelector('.cx-filter-row')) return;
    gallery.querySelector('.ex-filters').insertAdjacentHTML('afterend',galleryView);
    gallery.insertAdjacentHTML('beforeend',compareHTML()+galleryMotifs());
    const src = gallery.querySelector('[data-cx-source]'), scene = gallery.querySelector('[data-cx-scene]'), hue = gallery.querySelector('[data-cx-hue]'), form = gallery.querySelector('[data-cx-form]');
    const valuesAt = index => [...new Set(Object.values(viewTags).map(tags => tags[index]))];
    const sourceList = [...new Set(works().map(work => work.source.name))];
    src.innerHTML = tagOptions(sourceList,'不限来源');
    scene.innerHTML = tagOptions(valuesAt(0),'不限场景');
    hue.innerHTML = tagOptions(valuesAt(1),'不限色相');
    form.innerHTML = tagOptions(valuesAt(2),'不限特征');
    let active = true;
    let frame = 0;
    const options = [src,scene,hue,form];
    const extras = Object.fromEntries(works().map(work => [work.id, work.source.name+' '+viewTags[work.id]?.join(' ')]));
    function annotateGrid() {
      if (!grid.isConnected) { if (active) observer.disconnect(); active=false; return; }
      const [inSource,inScene,inHue,inForm] = options.map(el => el.value);
      const q = gallery.querySelector('#ex-query').value.trim().toLowerCase();
      const category = gallery.querySelector('[data-cat][aria-pressed="true"]')?.dataset.cat || 'all';
      const categoryExpr = {blessings:/吉祥/,doors:/门画/,stories:/故事/,customs:/风俗/}[category];
      const originalText = work => `${work.title} ${work.author} ${work.category} ${work.description}`.toLowerCase();
      const matches = works().filter(work => (!categoryExpr || categoryExpr.test(work.category)) && (!q || (originalText(work)+' '+extras[work.id].toLowerCase()).includes(q)));
      const original = works().filter(work => (!categoryExpr || categoryExpr.test(work.category)) && (!q || originalText(work).includes(q)));
      observer.disconnect();
      if (matches.length !== original.length) {
        grid.innerHTML = matches.map(window.Explore.card).join('');
        grid.dataset.cxSearch = 'yes';
      } else if (grid.dataset.cxSearch === 'yes') {
        delete grid.dataset.cxSearch;
        if (grid.querySelectorAll('.ex-artcard').length !== original.length) {
          grid.innerHTML = original.length ? original.map(window.Explore.card).join('') : '<div class="fy-blank ex-empty"><strong>没有找到相关作品</strong><p>可换个关键词，或清除当前筛选。</p><button type="button" data-clear class="fy-btn soft">清除筛选</button></div>';
        }
      }
      const cards = [...grid.querySelectorAll('.ex-artcard')];
      let total = 0;
      for (const card of cards) {
        const row = byId(card.getAttribute('href')?.split('/')[2]);
        const [tagScene,tagHue,tagForm] = viewTags[row?.id] || [];
        const show = (!inSource || row?.source.name === inSource) && (!inScene || tagScene === inScene) && (!inHue || tagHue === inHue) && (!inForm || tagForm === inForm);
        card.hidden = !show;
        if (show) total++;
      }
      grid.querySelector('[data-cx-empty]')?.remove();
      if (cards.length && !total) grid.insertAdjacentHTML('beforeend','<div class="fy-blank ex-empty" data-cx-empty><strong>没有符合这些条件的作品</strong><p>换一组选项，或重置附加筛选。</p></div>');
      const count = gallery.querySelector('.ex-count');
      if (count.textContent !== `${total} 件作品`) count.textContent = `${total} 件作品`;
      observer.observe(grid,{childList:true});
    }
    const observer = new MutationObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(annotateGrid); });
    options.forEach(el => el.addEventListener('change',annotateGrid));
    gallery.querySelector('[data-cx-reset]').addEventListener('click',() => { options.forEach(el => el.value=''); annotateGrid(); });
    grid.addEventListener('click',e => { if (e.target.closest('[data-clear]')) options.forEach(el => el.value=''); });
    annotateGrid();
    const left = gallery.querySelector('[data-cx-left]'), right = gallery.querySelector('[data-cx-right]'), view = gallery.querySelector('[data-cx-views]'), angle = gallery.querySelector('[data-cx-angle]'), tip = gallery.querySelector('[data-cx-tip]');
    [left.value,right.value] = marks().concat(['','']).slice(0,2);
    function updateCompare() {
      const lhs = byId(left.value), rhs = byId(right.value);
      remember([lhs?.id,rhs?.id].filter(Boolean));
      const notes = {compose:'先找整幅图最显眼的形状，再比较两件作品怎样引导视线。',color:'找出两张画中面积最大、对比最强的颜色。这里比较的是图像显示效果。',motif:'各找一处反复出现的线条或形状，比较它们的间距与疏密。'};
      tip.textContent = !lhs || !rhs ? '选两件作品，即可并排比较。' : lhs.id === rhs.id ? '两侧选了同一件作品，换一件再对照。' : notes[angle.value];
      view.innerHTML = [lhs,rhs].filter(Boolean).map(work => `<figure class="cx-compare-work">
        <a href="${artLink(work.id)}" aria-label="细看${esc(work.title)}"><img src="${work.image}" alt="${esc(work.title)}" loading="lazy"></a>
        <figcaption>${workTitle(work)}<small>${esc(work.category)} · ${esc(work.author)}</small></figcaption></figure>`).join('');
    }
    [left,right,angle].forEach(el => el.addEventListener('change',updateCompare));
    gallery.querySelectorAll('[data-cx-preset]').forEach(button => button.addEventListener('click',() => {
      [left.value,right.value] = button.dataset.cxPreset.split(',');
      updateCompare();
    }));
    updateCompare();
    if (location.hash.includes('?compare=1')) requestAnimationFrame(() => { const heading=gallery.querySelector('#cx-compare-heading'); heading?.focus({preventScroll:true}); heading?.scrollIntoView(); });
  }
  function hotspotHTML(work,list) {
    return `<section class="cx-panel cx-hotspot-panel" aria-labelledby="cx-hotspot-heading"><header class="cx-section-head"><div class="fy-eyebrow">图像观察</div><h2 id="cx-hotspot-heading">换个位置，细看这张画</h2><p>点画面上的圆点，或用下面的按钮选一处。放大时只查看来源图能提供的细节。</p></header>
      <div class="cx-hotspot-layout"><div class="cx-inside-image">
      <img src="${work.image}" alt="${esc(work.title)}细节位置图" loading="lazy">
      ${list.map((m,i) => `<button class="cx-image-mark" type="button" data-cx-detail="${i}" aria-label="${esc(m.label)}" aria-pressed="false" style="--cx-x:${m.x}%;--cx-y:${m.y}%">${i+1}</button>`).join('')}
      </div><div class="cx-hotspot-caption"><div class="cx-quick" role="group" aria-label="细节位置">${list.map((m,i) => `<button class="fy-btn soft" type="button" data-cx-detail="${i}" aria-pressed="false">${esc(m.label)}</button>`).join('')}</div>
      <figure><div class="cx-crop cx-active-crop"><img src="${work.image}" alt="" loading="lazy"></div>
      <figcaption aria-live="polite"><strong></strong><p></p></figcaption></figure></div></div></section>`;
  }
  function pairedHTML(work,pair) {
    return `<section class="cx-panel" aria-labelledby="cx-door-heading"><header class="cx-section-head">
      <div class="fy-eyebrow">门画对读</div><h2 id="cx-door-heading">两扇门之间</h2>
      <p>保留来源资料图的左右顺序，可切换只看左幅或右幅。分幅是对同一张资料图的裁切，未重新配对，也未左右翻转。</p></header>
      <div class="cx-quick" role="group" aria-label="选择查看范围"><button class="fy-btn soft" type="button" data-cx-pair-view="both" aria-pressed="true">并排看</button><button class="fy-btn soft" type="button" data-cx-pair-view="left" aria-pressed="false">只看左幅</button><button class="fy-btn soft" type="button" data-cx-pair-view="right" aria-pressed="false">只看右幅</button></div>
      <div class="cx-door-grid" data-cx-door-grid>${[['left',pair.left],['right',pair.right]].map(([side,label]) => `<figure data-cx-side="${side}"><div style="--cx-ratio:${pair.w/2}/${pair.h}"><img src="${work.image}" alt="${esc(work.title)} · ${label}" loading="lazy"></div><figcaption>${label}</figcaption></figure>`).join('')}</div>
    </section>`;
  }
  function practiceHTML(row,design) {
    const name=window.PracticeExtra?.names?.[design.id];
    if (!window.PracticeExtra?.paint) return '';
    const label=name || {fish:'莲鱼有余',peony:'牡丹报喜',fruit:'石榴纳福'}[design.id];
    return `<section class="cx-panel" aria-labelledby="cx-layer-heading"><header class="cx-section-head">
      <div class="fy-eyebrow">教学示意</div><h2 id="cx-layer-heading">跟着色版看成画</h2><p>${esc(design.fit)} 勾选某一版可单独观察它的位置。</p></header>
      <div class="cx-layer-grid"><canvas data-cx-layers-canvas width="700" height="510" role="img" aria-label="${esc(label)}教学线版与色版叠印示意"></canvas>
      <div><p><strong>${esc(label)}</strong> · 工坊原创教学图样</p>
        <fieldset class="cx-layers"><legend>选择可见印版</legend>${[['0','墨线版'],['1','赭黄版'],['2','朱红版'],['3','墨绿版']].map(([id,name]) => `<label><input type="checkbox" checked value="${id}" data-cx-layer><i data-cx-swatch="${id}" aria-hidden="true"></i>${name}</label>`).join('')}</fieldset>
        <div class="cx-quick"><button class="fy-btn soft" data-cx-layer-preset="0" type="button">只看墨线</button><button class="fy-btn soft" data-cx-layer-preset="0123" type="button">完整叠色</button></div>
        <p class="cx-layer-status" role="status"></p><a class="fy-btn" href="#/workshop/print/${design.id}">${row.id==='auspice' ? '用这张画的教学图样试印' : '用关联教学图样试印'}</a>
      </div></div></section>`;
  }
  function renderWork(mount,id) {
    const section = mount.querySelector('.ex-detail');
    const row = byId(id);
    if (!section || !row || section.querySelector('.cx-source')) return;
    const tags = viewTags[id] || [];
    section.querySelector('.ex-detailgrid > div').insertAdjacentHTML('beforeend',`<section class="cx-source" aria-labelledby="cx-source-heading">
      <h2 id="cx-source-heading">作品出处</h2><dl><div><dt>图像类型</dt><dd>公开展览或非遗资料图</dd></div><div><dt>署名</dt><dd>${esc(row.author)}</dd></div><div><dt>制作年代</dt><dd>本站未核实</dd></div>${tags.length? `<div><dt>观察标签</dt><dd>${tags.map(esc).join(' · ')}</dd></div>`:''}</dl>
      <a class="fy-resource" href="${esc(row.source.url)}" target="_blank" rel="noopener noreferrer">${esc(row.source.name)}</a>
      <p>原作和摄影权利归权利人；素材来源不等同于公开授权。</p>
      ${row.author==='邰立平' ? '<a class="fy-textlink" href="#/topic/masters">看邰立平的工作台与工艺影像</a>':''}
      <div class="cx-quick"><a class="fy-btn soft" href="#/gallery?compare=1" data-cx-add-compare>加入比对</a><a class="fy-btn soft" href="#/topic/motifs">纹样寓意</a></div>
    </section>`);
    const designs = practice[id];
    const insertion = section.querySelector('.ex-jumps');
    const list = motifs[id];
    insertion?.insertAdjacentHTML('beforebegin',(list ? hotspotHTML(row,list) : '')+(pairs[id] ? pairedHTML(row,pairs[id]) : '')+(designs ? practiceHTML(row,designs) : ''));
    section.querySelector('[data-cx-add-compare]').addEventListener('click',() => remember([id,...marks().filter(other => other!==id)].slice(0,2)));
    if (list) {
      const layer = section.querySelector('.cx-hotspot-caption');
      const crop = layer.querySelector('.cx-active-crop');
      const all = [...section.querySelectorAll('[data-cx-detail]')];
      function select(i) {
        const motif = list[i]; if (!motif) return;
        all.forEach(el => el.setAttribute('aria-pressed',String(Number(el.dataset.cxDetail)===i)));
        crop.style.setProperty('--cx-x',motif.x+'%'); crop.style.setProperty('--cx-y',motif.y+'%');
        layer.querySelector('figcaption strong').textContent=motif.label;
        layer.querySelector('figcaption p').textContent=motif.text;
      }
      all.forEach(el => el.addEventListener('click',() => select(Number(el.dataset.cxDetail))));
      const selected = Number(new URLSearchParams(location.hash.split('?')[1]||'').get('detail'));
      select(selected>0&&selected<=list.length ? selected-1 : 0);
      if(selected>0&&selected<=list.length) requestAnimationFrame(() => section.querySelector('.cx-hotspot-panel')?.scrollIntoView());
    }
    if (pairs[id]) {
      const buttons = [...section.querySelectorAll('[data-cx-pair-view]')];
      const panes = [...section.querySelectorAll('[data-cx-side]')];
      buttons.forEach(el => el.addEventListener('click',() => {
        const mode=el.dataset.cxPairView;
        buttons.forEach(btn => btn.setAttribute('aria-pressed',String(btn===el)));
        panes.forEach(pane => pane.hidden=mode!=='both' && pane.dataset.cxSide!==mode);
        section.querySelector('[data-cx-door-grid]').dataset.view=mode;
      }));
    }
    const layeredCanvas = section.querySelector('[data-cx-layers-canvas]');
    if (layeredCanvas) {
      const checkboxes=[...section.querySelectorAll('[data-cx-layer]')];
      function paint(record=false) {
        const checked=new Set(checkboxes.filter(el => el.checked).map(el => Number(el.value)));
        window.PracticeExtra.paint(layeredCanvas,designs.id,{layers:[1,2,3,0].filter(n => checked.has(n))});
        section.querySelector('.cx-layer-status').textContent=checked.size ? `已展示 ${checked.size} 层印版` : '纸面留白；选择一版开始叠印。';
        if (record && checked.size) window.PersonalExtra?.mark?.('layers');
      }
      checkboxes.forEach(el => el.addEventListener('change',() => paint(true)));
      section.querySelectorAll('[data-cx-layer-preset]').forEach(el => el.addEventListener('click',() => {
        checkboxes.forEach(box => box.checked=el.dataset.cxLayerPreset.includes(box.value)); paint(true);
      }));
      paint();
    }
  }
  function renderArtisan(mount) {
    const body = mount.querySelector('.fy-topic') || mount.querySelector('article');
    if (!body || body.querySelector('#cx-artisan-works')) return;
    const signed = ['auspice','officials','vase'].map(byId).filter(work => work?.author==='邰立平');
    if (!signed.length) return;
    body.insertAdjacentHTML('beforeend',`<section class="cx-panel" id="cx-artisan-works" aria-labelledby="cx-artisan-heading">
      <header class="cx-section-head"><div class="fy-eyebrow">从人到作品</div><h2 id="cx-artisan-heading">从署名作品看他的线与色</h2><p>这些作品的署名标注来自岭南画院展览资料。进入作品详情，可对照具体图像与原始出处。</p></header>
      <div class="ex-artgrid">${signed.map(window.Explore.card).join('')}</div>
      <div class="cx-quick cx-artisan-actions"><a class="fy-btn soft" href="#/lesson/video">查看工艺图文短片</a><a class="fy-btn soft" href="#/topic/printing">了解套印染填</a></div>
    </section>`);
  }
  window.CollectionExtra = {renderGallery,renderWork,renderArtisan};
})();
