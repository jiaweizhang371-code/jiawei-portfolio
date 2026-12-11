(() => {
  'use strict';
  const key='fengyin.v1.curation', maxSets=24, maxWorks=16;
  const list=()=>window.Explore?.artworks||[];
  const works=()=>new Map(list().map(a=>[a.id,a]));
  const esc=s=>window.FY.escape(s), go=s=>window.FY.go(s);
  const text=(s,n)=>typeof s==='string'?s.slice(0,n):'';
  const validId=id=>typeof id==='string'&&/^[a-z0-9-]{1,60}$/.test(id);
  const newId=()=>`ex-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
  const empty=()=>({id:newId(),title:'',intro:'',updated:'',items:[]});
  const knownUrl=u=>typeof u==='string'&&/^https:\/\//.test(u)?u:'';
  function load(){
    try{
      const source=JSON.parse(localStorage.getItem(key));if(!Array.isArray(source))return [];
      const library=works(),seen=new Set();
      return source.slice(0,maxSets).filter(s=>s&&validId(s.id)&&!seen.has(s.id)&&seen.add(s.id)).map(s=>{
        const ids=new Set();return {id:s.id,title:text(s.title,36).trim()||'未命名选藏',intro:text(s.intro,320),updated:text(s.updated,32),items:(Array.isArray(s.items)?s.items:[]).slice(0,maxWorks).filter(i=>i&&library.has(i.id)&&!ids.has(i.id)&&ids.add(i.id)).map(i=>({id:i.id,caption:text(i.caption,180)}))};
      });
    }catch{return [];}
  }
  function save(list){try{localStorage.setItem(key,JSON.stringify(list));return true;}catch{return false;}}
  const date=d=>{const parsed=new Date(d);return d&&Number.isFinite(parsed.getTime())?new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium',timeZone:'Asia/Shanghai'}).format(parsed):'';};
  const header=(label,title,lead='')=>`<header class="cu-header"><p class="fy-eyebrow">${label}</p><h1>${esc(title)}</h1>${lead?`<p class="cu-copy">${esc(lead)}</p>`:''}</header>`;
  const image=a=>`<img alt="${esc(a.title)}" src="${esc(a.image)}" decoding="async">`;
  const mainLink=(route,title,style='soft')=>`<a class="fy-btn ${style}" href="#/${route}">${title}</a>`;
  function overview(mount){
    const records=load(),library=works();
    mount.innerHTML=`<section class="fy-page cu-page">${header('凤印藏品 · 个人策展','自建选藏','从现有藏品挑出你想一起展出的作品，写下它们如何呼应。选藏仅保存在当前浏览器。')}<div class="fy-actions">${records.length<maxSets?mainLink('curation/new','新建选藏',''):''}${mainLink('gallery','浏览藏品')}</div>${records.length?`<div class="cu-deck">${records.map(s=>`<article class="fy-panel cu-card">${s.items.length?`<div class="cu-cover">${image(library.get(s.items[0].id))}</div>`:''}<div class="cu-card-copy"><h2>${esc(s.title)}</h2><p class="fy-note">${s.items.length} 件藏品${date(s.updated)?` · ${date(s.updated)}更新`:''}</p>${s.intro?`<p class="cu-intro-short">${esc(s.intro)}</p>`:''}<div class="fy-actions">${mainLink(`curation/${s.id}/exhibit`,'看展')}${mainLink(`curation/${s.id}`,'编辑')}</div></div></article>`).join('')}</div>`:`<div class="fy-blank"><strong>还没有个人选藏</strong><p>可以从三件相同题材的作品开始，例如找出三种年画中表达祝愿的方式。</p></div>`}${records.length>=maxSets?`<p class="fy-note">本机已保存 ${maxSets} 个选藏，可在已有选藏的编辑页里删除不用的选藏。</p>`:''}</section>`;
  }
  function missing(mount){mount.innerHTML=`<section class="fy-page cu-page">${header('个人策展','找不到这个选藏','选藏只保存在创建它的浏览器。')}${mainLink('curation','回到自建选藏')}</section>`;}
  function edit(mount,existing,initialArt){
    const model=existing||empty(),library=works();
    if(!existing&&library.has(initialArt))model.items=[{id:initialArt,caption:''}];
    mount.innerHTML=`<section class="fy-page cu-page">${header('凤印藏品 · 个人策展',existing?'编辑选藏':'新建选藏','给这组作品一个题目，编排观看顺序，也可以逐件写下你的观察。')}<div class="fy-actions">${mainLink('curation','全部选藏')}${existing?mainLink(`curation/${model.id}/exhibit`,'查看已保存展览'):''}</div><form class="cu-edit"><div class="fy-panel cu-fields"><label>选藏题目<input name="title" autofocus maxlength="36" required value="${esc(model.title)}" placeholder="例如：从门画看左右呼应"></label><label>策展说明（选填）<textarea name="intro" maxlength="320" rows="3" placeholder="你为什么把这些作品放在一起？">${esc(model.intro)}</textarea></label></div><div class="cu-selected"><h2>展出次序</h2><p class="fy-note" data-cu-count></p><ol class="cu-order"></ol></div><details class="fy-panel cu-picker" open><summary>从凤印藏品选画</summary><label class="cu-search" for="cu-search">查找作品<input id="cu-search" type="search" inputmode="search" placeholder="输入作品名、题材或作者"></label><p class="fy-note" data-cu-results aria-live="polite"></p><div class="cu-gallery"></div></details><div class="fy-actions cu-editor-actions"><button type="submit" class="fy-btn">保存选藏</button><a class="fy-textlink" href="#/curation">返回选藏页</a></div><p data-cu-status class="fy-note cu-status" role="status" aria-live="polite"></p></form>${existing?`<details class="fy-panel cu-delete"><summary>删除这个选藏</summary><p>这里只删除个人编排和展签，藏品与收藏记录会保留。</p><button class="fy-btn soft" type="button" data-cu-delete>确认删除</button><p class="fy-note" data-cu-delete-status role="status"></p></details>`:''}</section>`;
    const page=mount.querySelector('.cu-page'), form=page.querySelector('form'), ord=form.querySelector('.cu-order'), gallery=form.querySelector('.cu-gallery'), search=form.querySelector('#cu-search');
    const status=form.querySelector('[data-cu-status]');
    const tell=s=>{status.textContent=s;};
    const selected=id=>model.items.some(x=>x.id===id);
    function drawSelection(){
      form.querySelector('[data-cu-count]').textContent=`已选 ${model.items.length} 件。用「上移」「下移」安排顺序。`;
      ord.innerHTML=model.items.length?model.items.map((row,i)=>{
        const a=library.get(row.id);return `<li class="cu-row" data-cu-row="${a.id}"><div class="cu-row-pic">${image(a)}</div><div class="cu-row-content"><h3>${esc(a.title)}</h3><div class="cu-reorder"><button type="button" data-cu-move="up" ${i===0?'disabled':''} aria-label="上移 ${esc(a.title)}">上移</button><button type="button" data-cu-move="down" ${i+1===model.items.length?'disabled':''} aria-label="下移 ${esc(a.title)}">下移</button><button type="button" class="cu-remove" data-cu-remove aria-label="移出 ${esc(a.title)}">移出</button></div><label>个人展签（选填）<textarea data-cu-caption rows="2" maxlength="180" placeholder="写下这件作品在专题中的位置。">${esc(row.caption)}</textarea></label></div></li>`;
      }).join(''):'<li class="cu-none">暂未选画。展开下面的藏品列表即可添加。</li>';
    }
    function drawGallery(){
      const q=search.value.trim().toLocaleLowerCase();const candidates=list().filter(a=>!q||`${a.title} ${a.category} ${a.artist}`.toLocaleLowerCase().includes(q));
      form.querySelector('[data-cu-results]').textContent=candidates.length?`${candidates.length} 件可选作品`:'没有找到符合条件的作品，请换个词试试。';
      gallery.innerHTML=candidates.map(a=>`<button type="button" class="cu-pick" data-cu-pick="${a.id}" aria-pressed="${selected(a.id)}">${image(a)}<span>${esc(a.title)}</span><small>${selected(a.id)?'已选入':'选入展览'}</small></button>`).join('');
    }
    function updateFocus(id,preferred){
      const row=ord.querySelector(`[data-cu-row="${id}"]`);
      (row?.querySelector(`[data-cu-move="${preferred}"]:not(:disabled)`)||row?.querySelector('[data-cu-move]:not(:disabled)')||gallery.querySelector(`[data-cu-pick="${id}"]`)||search).focus({preventScroll:true});
    }
    ord.addEventListener('input',e=>{
      if(!e.target.matches('[data-cu-caption]'))return;
      const match=model.items.find(x=>x.id===e.target.closest('[data-cu-row]').dataset.cuRow);if(match)match.caption=text(e.target.value,180);
    });
    ord.addEventListener('click',e=>{
      const button=e.target.closest('button');const id=button?.closest('[data-cu-row]')?.dataset.cuRow;if(!id)return;
      const i=model.items.findIndex(x=>x.id===id);if(i<0)return;
      if(button.hasAttribute('data-cu-remove')){model.items.splice(i,1);drawSelection();drawGallery();updateFocus(id);tell(`已从选藏移出《${library.get(id).title}》。`);return;}
      const direction=button.dataset.cuMove,to=i+(direction==='up'?-1:1);
      if(!['up','down'].includes(direction)||to<0||to>=model.items.length)return;
      [model.items[i],model.items[to]]=[model.items[to],model.items[i]];drawSelection();updateFocus(id,direction);tell(`《${library.get(id).title}》已移至第 ${to+1} 位。`);
    });
    search.addEventListener('input',drawGallery);
    gallery.addEventListener('click',e=>{
      const id=e.target.closest('[data-cu-pick]')?.dataset.cuPick;if(!library.has(id))return;
      if(selected(id)){model.items=model.items.filter(x=>x.id!==id);tell(`已从选藏移出《${library.get(id).title}》。`);}
      else if(model.items.length<maxWorks){model.items.push({id,caption:''});tell(`已选入《${library.get(id).title}》。`);}
      else{tell(`一个选藏最多放入 ${maxWorks} 件作品。`);return;}
      drawSelection();drawGallery();gallery.querySelector(`[data-cu-pick="${id}"]`)?.focus({preventScroll:true});
    });
    form.addEventListener('submit',e=>{
      e.preventDefault();const title=text(form.elements.title.value.trim(),36);if(!title){tell('请给选藏填写一个题目。');form.elements.title.focus();return;}
      const old=load(),current=old.findIndex(x=>x.id===model.id);
      if(current<0&&old.length>=maxSets){tell('本机已达到选藏上限。当前内容还未保存。');return;}
      model.title=title;model.intro=text(form.elements.intro.value.trim(),320);model.items.forEach(row=>row.caption=row.caption.trim());model.updated=new Date().toISOString();
      if(current<0)old.unshift(model);else old.splice(current,1,model);
      if(!save(old)){tell('浏览器暂时无法保存。当前内容仍在编辑页，可以重试。');return;}
      window.FY.notify('选藏已保存');go(`curation/${model.id}/exhibit`);
    });
    page.querySelector('[data-cu-delete]')?.addEventListener('click',()=>{
      if(save(load().filter(x=>x.id!==model.id))){window.FY.notify('已删除选藏');go('curation');}
      else page.querySelector('[data-cu-delete-status]').textContent='浏览器暂时无法删除，请稍后重试。';
    });
    drawSelection();drawGallery();
  }
  function exhibit(mount,record){
    const library=works();
    mount.innerHTML=`<article class="fy-page cu-page cu-exhibit">${header('凤印藏品 · 个人策展',record.title)}${record.intro?`<p class="cu-intro">${esc(record.intro)}</p>`:''}<p class="cu-credits">${record.items.length} 件展品${date(record.updated)?` · ${date(record.updated)}`:''} · 个人策展文字</p><div class="fy-actions cu-controls">${mainLink(`curation/${record.id}`,'编辑选藏')}${mainLink('curation','全部选藏')}<button type="button" class="fy-btn soft" data-cu-print>打印 / 保存 PDF</button><button type="button" class="fy-btn soft" data-cu-export>下载文字清单</button></div>${record.items.length?`<div class="cu-wall">${record.items.map(r=>{
      const a=library.get(r.id),url=knownUrl(a.source?.url);return `<figure class="cu-frame"><a href="#/art/${a.id}" class="cu-worklink">${image(a)}</a><figcaption><h2><a href="#/art/${a.id}">${esc(a.title)}</a></h2><p class="cu-credits">${esc(a.artist||'来源未署名')} · ${esc(a.category)}</p>${r.caption?`<p class="cu-note">${esc(r.caption)}</p>`:''}${url?`<p class="cu-source">图像出处：<a href="${esc(url)}" class="fy-textlink" target="_blank" rel="noopener">${esc(a.source.name)}</a></p>`:''}</figcaption></figure>`;
    }).join('')}</div>`:'<div class="fy-blank"><p>这是一个空展览。在编辑页选入几件作品后，就能安排展出。</p></div>'}</article>`;
    mount.querySelector('[data-cu-print]').onclick=()=>window.print();
    mount.querySelector('[data-cu-export]').onclick=()=>{
      const rows=record.items.map((r,i)=>{const a=library.get(r.id);return [`${i+1}. ${a.title}`,`作者：${a.artist||'未署名'}；题材：${a.category}`,r.caption&&`个人展签：${r.caption}`,a.source?.name&&`图像出处：${a.source.name} ${knownUrl(a.source.url)}`].filter(Boolean).join('\r\n');});
      const file=new Blob(['\ufeff',[record.title,'凤印藏品 · 个人策展',date(record.updated),record.intro,'',...rows.map(r=>r+'\r\n')].join('\r\n')],{type:'text/plain;charset=utf-8'});
      const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download='凤印-个人选藏清单.txt';mount.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
    };
  }
  function render(mount,parts=[]){
    const [,id,mode]=parts;
    if(!id){overview(mount);return true;}
    if(id==='new'){edit(mount,null,new URLSearchParams(location.hash.split('?')[1]||'').get('work'));return true;}
    const record=load().find(s=>s.id===id);
    if(!record)missing(mount);else if(mode==='exhibit')exhibit(mount,record);else edit(mount,record);
    return true;
  }
  window.CurationExtra={render};
})();
