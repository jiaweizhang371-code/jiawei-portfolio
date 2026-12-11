(() => {
  'use strict';
  const key='fengyin.v1.learning-reflection';
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
  const list=k=>{const x=read(k,[]);return Array.isArray(x)?x:[];};
  const validDate=v=>typeof v==='string'&&Number.isFinite(Date.parse(v));
  const date=v=>validDate(v)?new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium',timeStyle:'short'}).format(new Date(v)):'';
  const fields=[
    ['goal','我的观察目标','例如：比较纸张对齐前后，鱼身上的朱红偏到了哪里。',100],
    ['observation','我实际看到了什么','描述一处具体的线条、色块或试印差异。',280],
    ['question','下一步想验证什么','写下一个疑问，或记下一件准备回看的作品。',180]
  ];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const parseNote=row=>Object.fromEntries(fields.map(([id,,,limit])=>[id,typeof row?.[id]==='string'?row[id].slice(0,limit):'']));
  function render(mount){
    const lessons=(window.Explore?.lessons||[]).filter(row=>row&&/^[a-z0-9-]+$/.test(row.id));
    const favorites=new Set(list('fengyin.v1.favorites')),lessonRead=new Set(list('fy-read-lessons-v1'));
    const favoriteCount=(window.Explore?.artworks||[]).filter(row=>favorites.has(row.id)).length;
    const lessonCount=lessons.filter(row=>lessonRead.has(row.id)).length;
    const prints=list('fengyin.v1.prints').filter(row=>row&&typeof row.id==='string'&&typeof row.image==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(row.image));
    const samples=prints.filter(row=>row.kind==='trial').length;
    const drafts=window.PracticeExtra?.getDrafts?.()||[];
    const stamps=read('fengyin.v1.stamps',{});
    const milestones=[
      [lessonRead.has('context'),'读凤翔','从门画、吉祥画和故事画找一个感兴趣的题材。','lesson/context','读入门课'],
      [favoriteCount>0,'选一幅','打开藏品，留下一张你想再看的年画。','gallery','逛藏品'],
      [Boolean(stamps?.layers),'看分版','在线版和色版之间切换，观察一块版留下哪部分印迹。','art/auspice','看色版拆解'],
      [Boolean(stamps?.register),'动手对版','给纸张定位，看一眼朱红与墨线偏移的试样。','workshop/print/fish','开始对版'],
      [prints.length>samples,'收一张印','将成画存入印匣；可选一张试样与成画并排看。','library','打开印匣']
    ];
    const complete=milestones.filter(([done])=>done).length;
    const next=milestones.find(row=>!row[0]);
    const stampRows=[['layers','识版'],['register','对版'],['print','成画']];
    const raw=read(key,{});let snapshot=parseNote(raw),savedAt=raw?.savedAt;
    mount.innerHTML=`<section class="fy-page fy-learning"><header><div class="fy-eyebrow">凤印研习</div><h1>研习手册</h1><p>从看一张年画到印一张自己的画。可按路线走，也可以直接打开感兴趣的环节。</p></header>
      <section class="fy-panel fy-lt-route" aria-labelledby="lt-route"><div class="fy-lt-heading"><h2 id="lt-route">一张年画的路线</h2><strong>${complete} / ${milestones.length} 项完成</strong></div>
        <progress class="fy-progress" value="${complete}" max="${milestones.length}" aria-label="研习路线完成进度"></progress>
        <ol>${milestones.map(([done,title,description,route,link])=>`<li><div><h3>${title}</h3><span data-complete="${done}" class="fy-lt-tag">${done?'已完成':'待体验'}</span><p>${description}</p></div><a class="fy-btn soft" href="#/${route}">${link}</a></li>`).join('')}</ol>
        <div class="fy-actions">${next?`<a class="fy-btn" href="#/${next[3]}">继续：${next[1]}</a>`:'<a class="fy-btn" href="#/research">体验答辩观察</a>'}${next?'<a class="fy-textlink" href="#/research">答辩观察</a>':''}</div></section>
      <section class="fy-panel" aria-labelledby="lt-progress"><h2 id="lt-progress">我的学习进度</h2>
        <dl class="fy-lt-stats"><div><dt>课程已读</dt><dd>${lessonCount} / ${lessons.length}</dd></div><div><dt>藏品收藏</dt><dd>${favoriteCount}</dd></div><div><dt>已存试印</dt><dd>${samples}</dd></div><div><dt>已存成画</dt><dd>${prints.length-samples}</dd></div><div><dt>未完成练习</dt><dd>${drafts.length}</dd></div></dl>
        <ul class="fy-lt-stamps" aria-label="学习印记">${stampRows.map(([id,label])=>`<li class="fy-lt-tag" data-complete="${Boolean(stamps?.[id])}">${label} · ${stamps?.[id]?'已获得':'待体验'}</li>`).join('')}</ul>
        <details class="fy-lt-lessons"><summary>查看课程阅读记录</summary><p class="fy-note">学完后可在课程底部点「标记已读」，这里会同步显示在本机保存的状态。</p><ul>${lessons.map(row=>`<li><a class="fy-textlink" href="#/lesson/${row.id}">${esc(row.title)}</a><span>${lessonRead.has(row.id)?'已读':'未读'}</span></li>`).join('')}</ul></details></section>
      <form class="fy-panel fy-lt-form" aria-labelledby="lt-notes"><h2 id="lt-notes">观察笔记</h2><p class="fy-note">把你的目标、观察和疑问记下来。笔记只存在当前浏览器，可以另存成文本。</p>
        ${fields.map(([id,label,hint,limit])=>`<label for="lt-${id}">${label}<textarea id="lt-${id}" name="${id}" rows="${id==='observation'?4:2}" placeholder="${hint}" maxlength="${limit}">${esc(snapshot[id])}</textarea></label>`).join('')}
        <div class="fy-actions"><button class="fy-btn" type="submit">保存笔记</button><button class="fy-btn soft" type="button" data-lt-download>下载保存的笔记</button></div><p class="fy-lt-status" role="status">${date(savedAt)?`上次保存：${esc(date(savedAt))}`:'还没有保存的笔记。'}</p></form></section>`;
    const form=mount.querySelector('.fy-lt-form'),status=form.querySelector('.fy-lt-status');
    const download=form.querySelector('[data-lt-download]');
    download.disabled=!Object.values(snapshot).some(Boolean);
    form.addEventListener('input',()=>{status.textContent='有未保存的改动。';});
    form.addEventListener('submit',e=>{
      e.preventDefault();const record=parseNote(Object.fromEntries(new FormData(form)));for(const k of Object.keys(record))record[k]=record[k].trim();
      const newDate=new Date().toISOString();try{localStorage.setItem(key,JSON.stringify({...record,savedAt:newDate}));snapshot=record;savedAt=newDate;for(const [id] of fields){const field=form.elements.namedItem(id);field.defaultValue=field.value=record[id];}status.textContent=`已保存到本机：${date(savedAt)}`;download.disabled=!Object.values(snapshot).some(Boolean);}
      catch{status.textContent='保存失败，浏览器无法写入本机数据。请保留当前文字。';}
    });
    download.addEventListener('click',()=>{
      const body=['凤印 · 研习观察笔记',date(savedAt),...fields.flatMap(([id,label])=>['',`${label}：`,snapshot[id]||'—'])].join('\r\n');
      const href=URL.createObjectURL(new Blob(['\ufeff',body],{type:'text/plain;charset=utf-8'}));
      const a=document.createElement('a');a.href=href;a.download='凤印-研习观察笔记.txt';form.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);
    });
  }
  window.LearningTrack={render};
})();
