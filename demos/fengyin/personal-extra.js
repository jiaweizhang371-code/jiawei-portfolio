(() => {
  'use strict';
  const prefix='fengyin.v1.';
  const stamps=[
    ['layers','识版','看过色版拆解','art/auspice'],
    ['register','对版','完成第一次对版','workshop/print/fish'],
    ['print','成画','印出第一张作品','workshop/print/fish']
  ];
  const programmes={
    'printing-open':{title:'从梨木到印张',image:'rubbing',intro:'先看纸张怎样贴到版上，再试着移动纸张，比较对齐前后色版留下的印迹。',links:[['topic/printing','读套印工序'],['workshop/print/fish','试做对版练习']]},
    'lines-and-colors':{title:'线版 · 色版 · 年画',image:'studio',intro:'把成品里的颜色和轮廓分开看，再到工坊逐版压印。',links:[['topic/colors','读颜色专题'],['art/auspice','看《吉庆有余》'],['workshop/print/fish','逐层套色']]},
    'year-picture-guide':{title:'年画里的吉祥意象',image:'auspice',intro:'从一张画的题材与纹样出发，读懂它与日常生活的关系。',links:[['topic/motifs','读纹样图鉴'],['art/auspice','看《吉庆有余》'],['topic/customs','读岁时民俗']]}
  };
  const esc=s=>window.FY.escape(s);
  const notify=s=>window.FY.notify(s);
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(prefix+key))??fallback;}catch{return fallback;}};
  const imageSafe=url=>typeof url==='string'&&/^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(url);
  const history=()=>{const records=read('prints',[]);return Array.isArray(records)?records.filter(x=>x&&typeof x.id==='string'&&imageSafe(x.image)):[];};
  const recorded=()=>{const value=read('stamps',{});return value&&typeof value==='object'&&!Array.isArray(value)?value:{};};
  function mark(key){
    if(!stamps.some(s=>s[0]===key))return false;
    const saved=recorded();
    if(saved[key])return true;
    saved[key]=new Date().toISOString();
    try { localStorage.setItem(prefix+'stamps',JSON.stringify(saved));return true; } catch { return false; }
  }
  const dateLabel=value=>{
    const d=new Date(value);
    if(typeof value!=='string'||!Number.isFinite(d.getTime()))return '';
    return new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
  };
  const sortDate=value=>Date.parse(value)||0;
  const link=(slug,text,classes='fy-textlink')=>`<a class="${classes}" href="#/${slug}">${text}</a>`;
  const draftRoutes=()=> {
    const rows=window.PracticeExtra?.getDrafts?.();
    return Array.isArray(rows)?rows.filter(row=>row&&/^[a-z0-9-]+$/.test(row.id)):[];
  };
  const draftLabel={register:'待对版',print:'套印中',finish:'已成画'};

  function renderAccount(mount){
    const host=mount.querySelector('.cm-account-main');
    if(!host||host.querySelector('.fy-px-account'))return false;
    const saved=recorded();
    const achieved=key=>Boolean(saved[key]||(key==='print'&&history().some(x=>x.kind!=='trial')));
    const completed=stamps.filter(([k])=>achieved(k)).length;
    const drafts=draftRoutes();
    host.insertAdjacentHTML('beforeend',`<section class="fy-px-account fy-panel" aria-label="工艺学习足迹">
      <header class="fy-px-header"><div><div class="fy-eyebrow">MY IMPRESSIONS</div><h2>工艺学习足迹</h2></div><span class="fy-px-muted">${completed} / ${stamps.length} 枚</span></header>
      <div class="fy-px-stamps">${stamps.map(([key,seal,name,route])=>`<a class="fy-px-stamp" href="#/${route}" data-earned="${achieved(key)}"><span aria-hidden="true">${seal}</span><strong>${name}</strong><small>${achieved(key)?'已完成':'待体验'}</small></a>`).join('')}</div>
      <div class="fy-px-accountlinks fy-actions">${link('library','打开印匣','fy-btn soft')}${link('library?panel=exhibit','制作个人小展','fy-btn soft')}${drafts.length?link('workshop/print/'+drafts[0].id,'继续最近的练习','fy-btn soft'):''}</div>
      <p class="fy-note">印记和印作只保存在当前浏览器。</p>
    </section>`);
    return true;
  }

  function renderEvents(mount,parts){
    const page=mount.querySelector('.cm-events');
    if(!page||page.querySelector('.fy-px-events'))return false;
    const event=parts[0]==='event';
    const id=event?parts[1]:'';
    if(event&&!Object.hasOwn(programmes,id))return false;
    const rows=event?[[id,programmes[id]]]:Object.entries(programmes);
    page.insertAdjacentHTML('beforeend',`<section class="fy-px-events fy-section" aria-label="${event?'活动配套材料':'自助学习活动'}">
     <div class="fy-sectionhead"><div><div class="fy-eyebrow">PROGRAMME NOTES</div><h2>${event?'活动配套材料':'自助主题体验'}</h2></div></div>
     <p class="fy-note">${event?'报名、取消和活动时间仍在详情上方。这里的图文和练习随时可打开。':'从已有活动主题继续学习。这里是 App 内的图文和动手练习，不需要预约。'}</p>
     <div class="fy-px-programmes ${event?'is-detail':''}">${rows.map(([slug,entry])=>`<article class="cm-card fy-px-programme">
      <img src="images/${entry.image}.jpg" alt="" loading="lazy" decoding="async">
      <div class="fy-px-programme-copy"><h3>${entry.title}</h3><p>${entry.intro}</p>
      <div class="fy-actions">${entry.links.map(([to,label])=>link(to,label,'fy-btn soft')).join('')}${event?'':link('event/'+slug,'查看活动详情')}</div></div>
     </article>`).join('')}</div>
    </section>`);
    return true;
  }

  function renderLibrary(mount,part){
    const page=mount.querySelector('.fy-page');
    if(!page||part==='favorites'||page.querySelector('.fy-px-library'))return false;
    const originals=page.querySelector('.fy-printgrid')||page.querySelector('.fy-blank');
    const selected=new Set();
    const records=history();
    const drafts=draftRoutes();
    const panel=document.createElement('section');
    panel.className='fy-px-library';
    panel.innerHTML=`<section class="fy-panel fy-px-archive" aria-labelledby="fy-px-archive-title">
      <header class="fy-px-header"><div><div class="fy-eyebrow">PRINT ARCHIVE</div><h2 id="fy-px-archive-title">印样档案</h2></div></header>
      <div class="fy-px-filters"><label>按画题筛选<input type="search" class="fy-px-search" placeholder="输入印作名称" autocomplete="off"></label>
      <label>印样类型<select class="fy-px-kind"><option value="all">全部记录</option><option value="finished">最终印作</option><option value="trial">试印样</option><option value="draft">未完练习</option></select></label>
      <label>排列顺序<select class="fy-px-order"><option value="recent">日期近到远</option><option value="oldest">日期远到近</option><option value="name">按名称排列</option></select></label></div>
      <p class="fy-note fy-px-totals" role="status"></p>
    </section>`;
    if(originals)originals.before(panel);else page.append(panel);
    const deck=document.createElement('div');
    deck.className='fy-printgrid fy-px-deck';
    deck.setAttribute('aria-label','印作和练习');
    panel.append(deck);
    // Keep existing empty-state action and detail routes. The enriched cards use the original card design.
    if(originals?.classList.contains('fy-printgrid'))originals.remove();
    const exhibit=document.createElement('section');
    exhibit.className='fy-panel fy-px-exhibit';
    exhibit.id='personal-exhibit';
    exhibit.innerHTML=`<header class="fy-px-header"><div><div class="fy-eyebrow">PERSONAL EXHIBITION</div><h2>我的小展</h2></div><span class="fy-px-count" aria-live="polite">已选 0 / 3</span></header>
      <p class="fy-note">从上方挑最多三张印作，为它们写一句展签，保存到设备。</p>
      <label class="fy-px-caption">展签<input type="text" maxlength="58" placeholder="例如：从第一次错印到对齐的那一刻"></label>
      <div class="fy-px-selection"></div>
      <div class="fy-actions"><button type="button" class="fy-btn fy-px-download" disabled>保存小展海报</button><button type="button" class="fy-btn soft fy-px-clear" disabled>清空选件</button></div>
    `;
    if(originals?.isConnected)originals.after(exhibit);else panel.after(exhibit);
    const search=panel.querySelector('.fy-px-search');
    const kind=panel.querySelector('.fy-px-kind');
    const order=panel.querySelector('.fy-px-order');
    const save=exhibit.querySelector('.fy-px-download');
    const clear=exhibit.querySelector('.fy-px-clear');
    const caption=exhibit.querySelector('input');
    const counts=panel.querySelector('.fy-px-totals');
    const draftItems=drafts.map(x=>({...x,recordType:'draft'}));
    const rowItems=records.map(x=>({...x,recordType:x.kind==='trial'?'trial':'finished'}));
    const all=[...rowItems,...draftItems];
    let exporting=false;
    function updateExhibit(){
      const recent=[...selected].map(key=>records.find(row=>row.id===key)).filter(Boolean);
      exhibit.querySelector('.fy-px-count').textContent=`已选 ${recent.length} / 3`;
      save.disabled=exporting||!recent.length;
      clear.disabled=!recent.length;
      exhibit.querySelector('.fy-px-selection').innerHTML=recent.map(x=>`<figure><img alt="" src="${esc(x.image)}"><figcaption>${esc(x.title)}</figcaption></figure>`).join('');
      return recent;
    }
    function drawResults(){
      const desired=kind.value;
      const query=search.value.trim().toLocaleLowerCase();
      const sorted=all.filter(x=>(desired==='all'||x.recordType===desired)&&String(x.title??'').toLocaleLowerCase().includes(query));
      sorted.sort((a,b)=>order.value==='name'?String(a.title??'').localeCompare(String(b.title??''),'zh-CN'):(sortDate(a.date)-sortDate(b.date))*(order.value==='oldest'?1:-1));
      counts.textContent=`显示 ${sorted.length} 条 · ${rowItems.length} 张印作 · ${drafts.length} 项未完练习`;
      deck.innerHTML=sorted.map(x=>{
        const draft=x.recordType==='draft';
        const label=draft?(draftLabel[x.phase]||'未完练习'):x.recordType==='trial'?'试印样':'最终印作';
        const detail=draft?'workshop/print/'+x.id:'print/'+encodeURIComponent(x.id);
        const retry=!draft&&/^[a-z0-9-]+$/.test(x.design||'')?link('workshop/print/'+x.design,'再次练习'):'';
        return `<article class="fy-px-record"><a class="fy-printcard" href="#/${detail}">${draft?'<div class="fy-px-draftart" aria-hidden="true">未完<br>印样</div>':`<img src="${esc(x.image)}" alt="${esc(x.title)}" loading="lazy">`}<strong>${esc(x.title||'我的年画')}</strong><small>${label}${dateLabel(x.date)?' · '+dateLabel(x.date):''}</small></a><div class="fy-px-recordlinks">${draft?link(detail,'继续编辑'):`<label class="fy-px-select"><input type="checkbox" value="${esc(x.id)}" ${selected.has(x.id)?'checked':''} aria-label="${esc('将'+x.title+'选入小展')}">选入小展</label>${retry}`}</div></article>`;
      }).join('');
      if(!sorted.length&&all.length)deck.innerHTML='<div class="fy-blank"><p>没有符合条件的印样，试试其他画题或类型。</p></div>';
      if(originals?.classList.contains('fy-blank'))originals.hidden=all.length>0;
    }
    selectEvent();
    drawResults();updateExhibit();
    if(new URLSearchParams(location.hash.split('?')[1]||'').get('panel')==='exhibit'){
      const header=exhibit.querySelector('h2');
      header.tabIndex=-1;
      requestAnimationFrame(()=>{if(header.isConnected){header.focus({preventScroll:true});header.scrollIntoView({block:'start'});}});
    }
    function selectEvent(){
      search.oninput=drawResults;kind.onchange=order.onchange=drawResults;
      deck.addEventListener('change',e=>{
        const checkbox=e.target;
        if(!checkbox.matches('input[type="checkbox"]'))return;
        if(checkbox.checked&&selected.size>=3){checkbox.checked=false;notify('一次最多选三张印作。');return;}
        if(checkbox.checked)selected.add(checkbox.value);else selected.delete(checkbox.value);
        updateExhibit();
      });
      clear.onclick=()=>{selected.clear();deck.querySelectorAll('input:checked').forEach(input=>{input.checked=false;});updateExhibit();};
      save.onclick=async()=>{
        const works=updateExhibit();
        if(!works.length||exporting)return;
        exporting=save.disabled=true;
        try{await exportPoster(works,caption.value.trim());notify('小展海报已生成。');}
        catch{notify('未能生成海报，请重试。');}
        finally{exporting=false;updateExhibit();}
      };
    }
    return true;
  }
  function loadImage(url){
    return new Promise((resolve,reject)=>{
      const img=new Image();
      img.onload=()=>resolve(img);
      img.onerror=reject;
      img.src=url;
    });
  }
  function wrap(ctx,value,width){
    const rows=[];
    let line='';
    for(const text of String(value)){
      if(ctx.measureText(line+text).width>width&&line){rows.push(line);line='';}
      line+=text;
    }
    if(line)rows.push(line);
    return rows;
  }
  async function exportPoster(works,caption){
    const images=await Promise.all(works.map(x=>loadImage(x.image)));
    const canvas=document.createElement('canvas');
    canvas.width=1240;canvas.height=266+images.length*538+140;
    const ctx=canvas.getContext('2d');
    if(!ctx)throw Error('canvas unavailable');
    ctx.fillStyle='#f7f5ef';ctx.fillRect(0,0,1240,canvas.height);
    ctx.strokeStyle='#b69a65';ctx.lineWidth=2;ctx.strokeRect(42,40,1156,canvas.height-80);
    ctx.fillStyle='#355343';ctx.font='600 25px Georgia, serif';ctx.fillText('FENGYIN / PERSONAL EXHIBITION',88,103);
    ctx.fillStyle='#24231f';ctx.font='700 75px "Microsoft YaHei",sans-serif';ctx.fillText('我的小展',80,201);
    ctx.fillStyle='#a92e27';ctx.fillRect(1031,106,108,108);
    ctx.fillStyle='#fffaf2';ctx.font='600 45px "Microsoft YaHei",sans-serif';ctx.fillText('凤印',1040,177);
    images.forEach((img,index)=>{
      const top=244+index*538;
      ctx.fillStyle='#ede8dc';ctx.fillRect(88,top,1064,440);
      const scale=Math.min(1016/img.naturalWidth,407/img.naturalHeight);
      const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
      ctx.drawImage(img,620-w/2,top+220-h/2,w,h);
      ctx.fillStyle='#24231f';ctx.font='600 27px "Microsoft YaHei",sans-serif';
      ctx.fillText(String(works[index].title??'我的年画'),90,top+478,1030);
      ctx.fillStyle='#355343';ctx.font='22px "Microsoft YaHei",sans-serif';
      ctx.fillText(works[index].kind==='trial'?'试印样 · 凤印工坊':'最终印作 · 凤印工坊',90,top+511);
    });
    const footer=244+images.length*538;
    ctx.fillStyle='#24231f';ctx.font='30px "Microsoft YaHei",sans-serif';
    wrap(ctx,caption||'从一块木版，到一张自己的年画。',1055).slice(0,2).forEach((line,i)=>ctx.fillText(line,88,footer+36+i*39));
    ctx.fillStyle='#355343';ctx.font='20px "Microsoft YaHei",sans-serif';
    ctx.fillText('凤翔木版年画 · 数字工坊教学作品',88,footer+120);
    const a=document.createElement('a');
    a.download='凤印-我的小展.png';
    a.href=canvas.toDataURL('image/png');
    document.body.append(a);a.click();a.remove();
  }

  window.PersonalExtra={renderAccount,renderEvents,renderLibrary,mark};
})();
