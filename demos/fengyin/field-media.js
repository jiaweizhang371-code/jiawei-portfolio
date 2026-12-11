(() => {
'use strict';
const stages={draft:'起稿与认版',carve:'刻版',register:'对版',press:'刷墨与压印',finish:'揭纸与看印张',handcolor:'手工染填'};
const kinds={work:'真实年画',person:'传承与现场照片',video:'工艺影像'};
const links={draft:'lesson/draft',carve:'workshop/classic',register:'workshop/print/fish',press:'workshop/print/fish',finish:'library',handcolor:'topic/printing'};
const prompts={draft:'找画稿或旧版出现的位置，比较版面和纸面方向。',carve:'观察哪些地方被刻下，哪些线条保留在版面。',register:'留意印匠何时检查纸的位置，回到下方再试自己的对版。',press:'看刷墨、铺纸和施压怎样衔接，再回到当前色版继续。',finish:'对照揭下的印张，观察颜色边缘、线条和留白。',handcolor:'把套印已经留下的色块与后续手工染填分开看。'};
const items=()=>window.FieldMediaData?.items||[], esc=s=>window.FY.escape(s), key='fengyin.v1.media-notebook';
const itemPath=id=>`#/materials/${id}`;
const route=(path,label,style='fy-textlink')=>`<a class="${style}" href="#/${esc(path)}">${esc(label)}</a>`;
const ext=(url,label,style='fy-btn soft')=>/^https:\/\//.test(url||'')?`<a class="${style}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`:'';
const getRecord=()=>{try{const d=JSON.parse(localStorage.getItem(key));return d&&typeof d==='object'&&!Array.isArray(d)?d:{}}catch{return {}}};
const getEntry=(id,records=getRecord())=>Object.hasOwn(records,id)?records[id]||{}:{};
function saveEntry(id,record){try{const d=getRecord();d[id]=record;localStorage.setItem(key,JSON.stringify(d));return true;}catch{window.FY.notify('本机空间不可用，记录没有保存。');return false;}}
function stagePanel(stage){
 if(!Object.hasOwn(stages,stage))return '';
 const list=items().filter(x=>x.tags?.includes(stage)&&x.kind!=='work'&&!x.file);
 if(!list.length)return '';
 const priority=list.sort((a,b)=>score(stage,b.id)-score(stage,a.id)).slice(0,3);
 return `<details class="fy-panel fm-step"><summary>真实资料 · ${stages[stage]}</summary><p>${prompts[stage]}</p><ul>${priority.map(x=>`<li><a class="fy-textlink" href="${itemPath(x.id)}">${esc(x.title)}</a> <small>${esc(x.credit)}</small></li>`).join('')}</ul>${route('materials?stage='+stage,'查看这一工序的所有资料')}</details>`;
}
function score(stage,id){const first={draft:'xinhua-pearwood',carve:'fengxiang-1997',register:'fengxiang-1997',press:'cctv-live',finish:'fengxiang-1997',handcolor:'tai-weiwei'};return first[stage]===id?2:id==='fengxiang-1997'||id==='cctv-live'||id==='tai-blackline-class'?1:0;}
function associated(mount,r,s){
 const block=mount.querySelector('.fy-page,.fy-topic,.fy-ws');if(!block)return;
 const topical={masters:'person',video:'video'};
 const stage={craft:'draft',tools:'carve',drawing:'draft',printing:'press',history:'draft',heritage:'draft',draft:'draft',carve:'carve',color:'register'};
 let html='';
 if(r==='gallery'){
  html=`<section class="fy-panel fm-related"><h2>查馆藏原图与出处</h2><p>从藏品回到馆方记录，也可以继续查传承人和工艺实拍。</p>${route('materials?kind=work','打开真实素材档案','fy-btn soft')}</section>`;
 }else if(r==='art'){
  const found=items().filter(row=>row.work===s||row.artId===s);
  if(found.length)html=`<section class="fy-panel fm-related"><h2>连着原资料看</h2><ul>${found.map(x=>`<li><a class="fy-textlink" href="${itemPath(x.id)}">${esc(x.title)}</a> <small>${esc(x.credit)}</small></li>`).join('')}</ul></section>`;
 }else if(r==='lesson'||r==='topic'){
  const kind=(s==='makers'?'person':topical[s]);
  if(kind)html=`<section class="fy-panel fm-related"><h2>${kind==='person'?'进一步看人物照片':'观看原机构实拍'}</h2><div class="fy-actions">${route('materials?kind='+kind,'浏览'+kinds[kind],'fy-btn soft')}</div></section>`;
  else if(stage[s])html=stagePanel(stage[s]);
 }else if(r==='workshop'&&!s){
  html=`<section class="fy-panel fm-related"><h2>对照真实工序</h2><p>先从现场资料认出动作，再在 App 里自己的印张上试一试。</p><div class="fy-actions">${route('materials?kind=video','工艺实拍','fy-btn soft')}${route('materials?kind=person','传承人照片','fy-btn soft')}</div></section>`;
 }else if(r==='workshop'&&s==='classic'){
  html=stagePanel('carve');
 }
 if(html){const after=r==='gallery'?block.querySelector('.ex-footnote'):null;if(after)after.insertAdjacentHTML('beforebegin',html);else block.insertAdjacentHTML('beforeend',html);}
}
const markName=x=>x.kind==='video'?'标记已观察':'标记已阅读';
function detail(mount,x){
 const entries=getEntry(x.id);
 const media=x.image?`<figure class="fm-feature"><img src="${esc(x.image)}" alt="${esc(x.imageAlt||x.title)}"><figcaption>${esc(x.imageCredit||x.credit)}</figcaption></figure>`:x.onlineImage?`<figure class="fm-feature" id="fm-remote"><button class="fy-btn soft" type="button" id="fm-load-image">在线查看馆方图像</button><div class="fm-online-slot"></div><figcaption>${esc(x.imageCredit)} <a class="fy-textlink" href="https://creativecommons.org/share-your-work/cclicenses/" target="_blank" rel="noopener noreferrer">查看 CC BY 许可</a></figcaption><p class="fy-note" id="fm-image-status" role="status">需联网读取馆方图像；原图录入口仍可用。</p></figure>`:'';
 mount.innerHTML=`<article class="fy-page fm-page"><a class="fy-textlink" href="#/materials?kind=${x.kind}">返回${kinds[x.kind]}</a><p class="fy-eyebrow">田野资料 / ${esc(kinds[x.kind])}</p><h1>${esc(x.title)}</h1><p>${esc(x.meta||'')}</p><p class="fm-credit">${esc(x.credit)}</p>${media}${x.file?`<video class="fm-video" src="${esc(x.file)}" controls preload="metadata" playsinline aria-label="原有工艺图文演示"></video>`:''}
 <div class="fy-panel"><h2>带着问题看</h2><p>${esc(x.guide)}</p>${x.sourceHint?`<p class="fy-note">${esc(x.sourceHint)}</p>`:''}<div class="fy-actions">${ext(x.url,x.kind==='video'?'在来源网站观看':x.kind==='work'?'看馆方或原图录':'查看来源与实拍照片')}${x.embed?'<button class="fy-btn soft" type="button" id="fm-play">加载发布方播放器</button>':''}${x.artId?route('art/'+x.artId,'打开这件藏品','fy-btn soft'):x.work?route('art/'+x.work,'对照相关藏品','fy-btn soft'):''}${x.practice?route(x.practice,x.kind==='work'?'读相应工艺或试印':'回到相关工艺','fy-btn soft'):''}</div><div id="fm-player"></div>${x.url&&!x.file?'<p class="fy-note">外部图像和视频需联网；来源页在新标签打开，当前工坊进度保留。</p>':''}</div>
 <form class="fy-panel fm-note"><h2>我的资料观察</h2><p>写下你在这件作品或这一工序中看到的具体变化，记录只存在当前浏览器。</p><label>观察笔记<textarea rows="4" maxlength="360" name="note">${esc(entries.note||'')}</textarea></label><div class="fy-actions"><button class="fy-btn" type="submit">保存笔记</button><button type="button" class="fy-btn soft" data-fm-toggle="pin" aria-pressed="${!!entries.pin}">${entries.pin?'已收藏资料':'收藏资料'}</button><button type="button" class="fy-btn soft" data-fm-toggle="seen" aria-pressed="${!!entries.seen}">${entries.seen?'已记录观察':markName(x)}</button></div><p class="fy-note" id="fm-note-status" role="status"></p></form></article>`;
 const form=mount.querySelector('.fm-note'),status=form.querySelector('#fm-note-status'),text=form.elements.note;
 form.onsubmit=e=>{e.preventDefault();if(saveEntry(x.id,{...getEntry(x.id),note:text.value.trim().slice(0,360)}))status.textContent='笔记已保存在当前浏览器。';};
 form.querySelectorAll('[data-fm-toggle]').forEach(button=>button.onclick=()=>{const prop=button.dataset.fmToggle,record=getEntry(x.id),value=!record[prop];if(saveEntry(x.id,{...record,[prop]:value})){button.setAttribute('aria-pressed',String(value));button.textContent=prop==='pin'?(value?'已收藏资料':'收藏资料'):(value?'已记录观察':markName(x));status.textContent='记录已保存。';}});
 const play=mount.querySelector('#fm-play');if(play&&/^[A-Za-z0-9_-]{11}$/.test(x.embed))play.onclick=()=>{const iframe=document.createElement('iframe');iframe.className='fm-video';iframe.title=x.title;iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.src=`https://www.youtube-nocookie.com/embed/${x.embed}`;mount.querySelector('#fm-player').replaceChildren(iframe);play.disabled=true;};
 const displayImage=mount.querySelector('#fm-load-image');if(displayImage&&/^https:\/\/collections\.culture\.tw\//.test(x.onlineImage))displayImage.onclick=()=>{const img=new Image(),slot=mount.querySelector('.fm-online-slot'),label=mount.querySelector('#fm-image-status');img.alt=x.imageAlt||x.title;img.referrerPolicy='no-referrer';label.textContent='正在读取馆方图像…';displayImage.disabled=true;const failed=()=>{clearTimeout(timer);label.textContent='暂时无法读取图片，可以打开下方馆方图录。';displayImage.disabled=false;img.onload=img.onerror=null;};const timer=setTimeout(failed,12000);img.onerror=failed;img.onload=()=>{clearTimeout(timer);slot.replaceChildren(img);label.textContent='已显示馆方原图预览。';};img.src=x.onlineImage;};
}
function list(mount){
 const params=new URLSearchParams(location.hash.split('?')[1]||''), kind=Object.hasOwn(kinds,params.get('kind'))?params.get('kind'):'',stage=Object.hasOwn(stages,params.get('stage'))?params.get('stage'):'';
 mount.innerHTML=`<section class="fy-page fm-page"><p class="fy-eyebrow">FENGYIN / 资料室</p><h1>真实素材档案</h1><p>从一张作品、一次现场制作或一张人物照片出发，回到相应的藏品与工坊步骤。原有离线影片也保留在这里。</p><div class="fy-panel fm-filters"><label>类别<select id="fm-kind"><option value="">全部类别</option>${Object.entries(kinds).map(([v,n])=>`<option value="${v}"${v===kind?' selected':''}>${n}</option>`).join('')}</select></label><label>工序<select id="fm-stage"><option value="">所有工序</option>${Object.entries(stages).map(([v,n])=>`<option value="${v}"${v===stage?' selected':''}>${n}</option>`).join('')}</select></label><label class="fm-keyword">关键词<input id="fm-query" type="search" placeholder="作品名、人物名或机构" autocomplete="off"></label><label class="fm-check"><input type="checkbox" id="fm-pinned"${params.get('saved')==='1'?' checked':''}> 只看我的收藏</label><button class="fy-btn soft" type="button" id="fm-download">导出观察清单</button><p class="fm-count fy-note" role="status"></p></div><div class="fm-grid"></div></section>`;
 const q=s=>mount.querySelector(s), kindSel=q('#fm-kind'),stageSel=q('#fm-stage'),query=q('#fm-query'),pinned=q('#fm-pinned');
 function draw(){
  const records=getRecord(),needle=query.value.trim().toLowerCase();
  const rows=items().filter(x=>(!kindSel.value||x.kind===kindSel.value)&&(!stageSel.value||x.tags?.includes(stageSel.value))&&(!pinned.checked||getEntry(x.id,records).pin)&&`${x.title} ${x.meta} ${x.credit} ${x.guide}`.toLowerCase().includes(needle));
  q('.fm-count').textContent=`${rows.length} 项资料 · ${items().filter(x=>getEntry(x.id,records).pin).length} 项已收藏`;
  q('.fm-grid').innerHTML=rows.length?rows.map(x=>`<a class="fy-work fm-card" href="${itemPath(x.id)}">${x.image?`<img src="${esc(x.image)}" alt="${esc(x.imageAlt||x.title)}" loading="lazy">`:''}<div><small>${kinds[x.kind]}${x.file?' · 本地可看':x.artId?' · 馆藏图本地可看':' · 查看原出处'}${getEntry(x.id,records).pin?' · 已收藏':''}</small><strong>${esc(x.title)}</strong><small>${esc(x.credit)}</small></div></a>`).join(''):'<p class="fy-blank">没有符合的资料。可以调整工序、类别或关键词。</p>';
 }
 [kindSel,stageSel,pinned].forEach(el=>el.addEventListener('change',draw));query.addEventListener('input',draw);draw();
 q('#fm-download').onclick=()=>{
  const records=getRecord(),rows=items().filter(x=>{const a=getEntry(x.id,records);return a.note||a.pin||a.seen;});if(!rows.length){window.FY.notify('先保存一条资料观察或收藏，再导出。');return;}
  const content='凤印 · 资料观察清单\n\n'+rows.map(x=>{const a=getEntry(x.id,records);return [x.title,x.credit,x.url||'本地工艺素材',a.seen?'已记录观察':'',a.note||''].filter(Boolean).join('\n');}).join('\n\n');
  const url=URL.createObjectURL(new Blob(['\ufeff',content],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='凤印-资料观察清单.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
 };
}
function render(mount,parts){const x=items().find(row=>row.id===parts[1]);return x?detail(mount,x):list(mount);}
window.FieldMedia={render,associated,stagePanel};
})();
