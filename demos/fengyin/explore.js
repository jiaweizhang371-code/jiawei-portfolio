(() => {
  "use strict";
  const museum = { name: "岭南画院（岭南美术馆）· 凤翔木版年画展览资料", url: "https://www.lnmsg.net/newsinfo/2459180.html" };
  const shaanxi = { name: "陕西非遗 · 凤翔木版年画", url: "https://www.sxfycc.com/home/Index/library_detail.html?id=16" };
  const heritage = { name: "中国非物质文化遗产网 · 项目档案", url: "https://www.ihchina.cn/project_details/13911.html" };
  const maker = "邰立平";
  const artworks = [
    ["auspice","吉庆有余","吉祥",maker,museum,"鱼身与周围装饰共同构成一幅贺岁画。‘有余’借‘鱼’的谐音，寄托日子丰足、年年有余的愿望。","沿着鱼的轮廓看一圈：哪一处的墨线最突出？再观察鱼鳞怎样通过重复变成纹样。","motifs"],
    ["tradition","秦琼、敬德","门画","来源页未署名",shaanxi,"秦琼、敬德是门神题材中常见的两位武将。成对张贴的门画，要结合两张画和实际门扇一起观看。","比较两幅人物的姿态、武器方向与视线。想象它们贴在并列的两扇门上时，会怎样构成一组。","culture"],
    ["fish","鱼乐图","吉祥",maker,museum,"鱼是年画中常见的吉祥形象，也是一种适合观察轮廓和重复纹样的对象。","先看图中鱼的游动方向，再看鱼鳞和鱼尾上的线条：哪些线条区分了结构，哪些只是装饰？","motifs"],
    ["officials","加官进爵 加官进禄","门画",maker,museum,"成组人物画借题名表达世俗祝愿。读这两张图时，可以把服饰、手持物与左右呼应的关系放在一起观察。","在两幅作品中分别找到人物持物，比较其轮廓与位置。","culture"],
    ["general","老将军","门画",maker,museum,"武将年画用姿态、服饰和装饰强化人物形象。相较于辨认具体身份，观察构图怎样表现威严更有帮助。","从脸部移到肩甲，观察线条的粗细与疏密如何变化。","carve"],
    ["themes","三盗芭蕉扇","戏曲故事","来源页未署名",shaanxi,"作品以《西游记》中借扇的故事为题，把观众熟悉的角色和冲突纳入年画画面。","不读标题时，你能通过哪些动作、道具或位置判断人物在做什么？","culture"],
    ["liuhai","刘海撒金钱","故事与吉祥",maker,museum,"刘海是民间故事中常见的人物。此类题材把可识别的人物与吉祥愿望结合，让画面同时承载叙事和祝愿。","先找画面里的主角，再找与标题呼应的细节，比较它们如何引导视线。","motifs"],
    ["flowers","倩女寻梅 佳人爱菊","吉祥",maker,museum,"以梅、菊入画的成组作品，把人物姿态和花卉形态一起组织进构图。","比较两幅的枝条走势：长线条如何把目光从人物带向花卉？","carve"],
    ["family","祖孙乐 婆孙戏","风俗",maker,museum,"这组作品从人与人的互动来表现亲情与日常风俗。人物的动作能让观众先读出场景，再辨认细节。","观察人物手势和彼此间的距离。画家把哪些部分留给人物，又把哪些空间留白？","culture"],
    ["busy","女十忙图","风俗",maker,museum,"《女十忙图》把日常劳作纳入年画题材。画中的动作、器物为理解民间生活提供了观察线索。","挑选两种动作，找出人物用手、身姿和器物表达劳动的方式。","culture"],
    ["children","增福童子 纳祥童子","吉祥",maker,museum,"福与祥既出现在题名里，也借由童子和装饰形象进入画面，是年节祝愿的一种表现方式。","先比较两张画人物的脸部和姿态，再看看伴随人物出现的装饰。","motifs"],
    ["vase","富贵花瓶菊、梅","吉祥",maker,museum,"瓶花组成一组可供对照的年画。花叶的疏密和瓶形的稳定感形成对比，这种安排也有助于观看装饰纹样。","对照菊、梅两张，比较花簇、枝条与瓶身各占了多大空间。","motifs"],
    ["seasons","四时报喜","吉祥",maker,museum,"题名中的‘四时’点出贯穿岁时的祝愿。观察作品时，可以把组成画面的花卉和其他细节看成相互呼应的视觉线索。","试着先把画面分成几个区域，再比较各区域间图案的重复与变化。","color"],
    ["butterfly","猫蝶富贵","吉祥",maker,museum,"‘猫蝶’常用作对‘耄耋’的谐音提示，表达长寿祝愿。除谐音外，还可以把猫、蝶和其他装饰当成一组构图来读。","找出猫与蝶后，再比较两种形象的大小、位置与周围留白。","motifs"],
    ["longevity","连年有余 人寿年丰","吉祥","邰怡",museum,"两张年画分别借题名表达有余与丰年长寿。成组阅读时，可比较它们怎样用不同的画面表达相近的祝愿。","检查作品题名与画面对应关系，再找出两幅图中最先吸引你的轮廓或色块。","color"],
    ["master","童子抱鱼（画面描述）","吉祥","来源页未署名",shaanxi,"童子与鱼组合出现在贺岁题材中。本图采用描述性的画面标题，便于在资料页上核对。","观察鱼和童子轮廓相接的地方：墨线如何帮助分清前后？","color"]
  ].map(([id,title,category,author,source,description,observe,lesson],i) => ({id,title,category,author,artist:author,source,description,observe,lesson,image:`images/${id}.jpg`,n:i+1}));
  const firstMaterialNumber=artworks.length+1;
  artworks.push(...(window.FieldMediaData?.collectionRows||[]).map((work,i)=>({...work,n:firstMaterialNumber+i})));
  const lessons = [
    {id:"context", title:"从凤翔认识木版年画", subtitle:"知道它从哪来，再看它印什么。", image:"tradition", imageSource:shaanxi, mins:3, source:heritage, sections:[["从使用场景认识年画","凤翔木版年画流传于陕西宝鸡凤翔。了解一张年画，可以先问它画的是什么、原来为什么印、挂在哪里。门画、吉祥画和故事画提供了不同的观察入口。"],["从画面回到木版","一张纸上的图像，可以从轮廓、颜色、题材三个角度分别观看。接下来的课程把观看重点从画面移到制版与套印，再回到节俗使用。"]], tip:"在展厅找一张吉祥画和一张门画，各用一句话说说它们可能表达的愿望。", art:"tradition"},
    {id:"draft", title:"起稿、工具与材料", subtitle:"从纸上的画稿，到木板上的图样。", image:"archive", imageCaption:"邰立平绘画资料",mins:4,source:shaanxi, sections:[["先安排线条和色块","动刀前先处理画稿，让轮廓、疏密与留白看得清楚。观察画稿时，可以分别寻找决定外形的主要线条、表现衣饰或鳞纹的细节，以及准备上色的范围。"],["反向关系和后续转印","印版上的图样印到纸上会左右翻转。理解这一关系，可以把透明纸上的字或图案翻过来看：材料不同，映射关系相同。"]],tip:"想一想：如果年画上有字，版面和最终印张上的字会不会朝向相同？",art:"family"},
    {id:"carve", title:"刻版与凸版印痕", subtitle:"刻去留白，留下可着墨的部分。",image:"studio",imageCaption:"邰立平刻版资料",mins:4,source:shaanxi,sections:[["看凸起，也看刻去的部分","在凸版印刷中，留在表面的凸起部分可以着墨并压到纸上。刻下去的区域一般不直接触纸，形成相应的留白。"],["对照动作与结果","工坊把去刻动作简化为触屏刻划。试着在版面同一区域向两个方向刻划，然后观察印痕的变化。数字体验用于说明凸版原理，实际工具和刀法要在专业指导下练习。"]],tip:"如果把应当着墨的凸线也刻掉，印出来的图像会怎样改变？",art:"general"},
    {id:"color",title:"分版套色与对版",subtitle:"把颜色分开，再把它们对到一起。",image:"rubbing",imageCaption:"木版年画拓印展示",mins:6,source:shaanxi,sections:[["分版：看见每块版负责什么","在用分版套色的作品中，线版负责主要的线条，不同色版分别转印对应的色块。可以先看线版试样来理解色块位置，实际制作中的印制流程、染填方式还需结合具体作品。"],["对版：重复印到同一张纸","纸和各版的位置要保持一致。偏移时，颜色容易跑出轮廓、留下不应有的空隙，或和别的颜色意外重叠。图示与电子工坊把这类变化放大，方便比对。"],["线、色与收尾","陕西非遗资料记录了凤翔年画的号色、套印和手绘染填等环节。不同作品及工艺记录所见次序并非完全相同，应用内显示的分层顺序是教学演示。"]],tip:"在电子工坊把某块色版略微错开，先猜印痕会往哪里偏，再用版标重新对齐。",art:"auspice"},
    {id:"motifs",title:"从鱼纹读懂吉祥寓意",subtitle:"顺着图案读出年画里的祝愿。",image:"fish",mins:4,source:museum,sections:[["谐音怎样变成图像","鱼与‘余’的谐音常被用来表达富足祝愿。看到鱼时，还应把作品题名、与鱼组合的形象以及画面中的文字一起读。"],["从题材回到版面","把画面放大，可以看到鱼鳞等重复纹样如何组成色块，也能比较线条和颜色在不同位置的边缘。相同的吉祥寓意可以由不同构图表现。"]],tip:"对照《吉庆有余》和《鱼乐图》，尝试写下一处共同点和一处构图差异。",art:"fish"},
    {id:"culture",title:"门画与岁时风俗",subtitle:"把一张展品还原到它原来的场景。",image:"officials",imageSource:museum,mins:4,source:heritage,sections:[["位置会改变阅读方式","门画成对时，人物朝向、武器姿势和两张之间的空白都成为构图的一部分。想象它放到门扇上以后，观察距离和观看顺序会怎样改变。"],["在吉祥与生活之间","与门画对比，《祖孙乐 婆孙戏》《女十忙图》等作品让亲情与日常劳作进入画面。展厅在题材标签之外提供‘看画提示’，让观看者用画面细节核对自己的理解。"]],tip:"选一幅作品，试着同时描述它的画面题材和使用场景；如果没有证据判断场景，就标注为推测。",art:"busy"},
    {id:"makers",title:"传承人：邰立平",subtitle:"在真实作品和工序照片之间读一位手艺人。",image:"portrait",imageCaption:"邰立平肖像",imageSource:museum,mins:4,source:shaanxi,sections:[["把照片与作品放在一起看","陕西非遗资料页和展览资料提供了邰立平的制版、绘画资料及作品。浏览时，可把‘谁在做’和‘怎样做成’联系起来。"],["区分事实和解读","作品名称、图像来源和有署名的作者按原资料注明；展厅里的构图观察和寓意提示是阅读引导。现场观看、访问作坊和核对来源资料，能补足屏幕上看不到的细节。"]],tip:"对读传承人照片和一件署名作品，分别列出可以确认的信息与需要进一步了解的问题。",art:"auspice"},
    {id:"video",title:"影像：从版面到印张",subtitle:"把工序放在一条易回看的时间线上。",image:"rubbing",imageCaption:"木版年画拓印展示",mins:3,source:shaanxi,video:"media/craft-story.mp4",sections:[["观看提示","这段短片是原网站使用的工艺图文演示，由资料图与屏幕上的字幕组成。观看时留意画稿、木版和印张何时分别出现。"],["暂停，对照画面","遇到色块和线版的画面，可以暂停并说出当前在准备什么。再打开电子刻印工坊，试着用相同的概念解释自己的操作。"]],tip:"观看后用三句话描述：每版负责什么、如何让不同版对齐、偏移时会发生什么。",art:"master"}
  ];
  const categoryFilters = [["all","全部"],["blessings","吉祥"],["doors","门画"],["stories","故事"],["customs","风俗"]];
  const readSet = () => { try { return new Set(JSON.parse(localStorage.getItem("fy-read-lessons-v1") || "[]")); } catch { return new Set(); } };
  const num = i => String(i).padStart(2,"0");
  const icon = (name) => {
    const paths = { search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>', bookmark:'<path d="M6 3.8h12v16l-6-4.3-6 4.3z"/>', expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>', turn:'<path d="M4 12h15m-6-6 6 6-6 6"/>', check:'<path d="m5 12 4 4 10-10"/>' };
    return `<svg class="fy-stroke" viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
  };
  const src = item => `<a class="fy-resource" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name} ↗</a>`;
  const detailPath = id => `#/art/${id}`;
  const lessonPath = id => `#/lesson/${id}`;
  const lessonImage = row => `images/${row.image}.jpg`;
  const isFavorite = id => Boolean(window.FY?.isFavorite?.(id));
  const state = { category:"all", query:"" };
  function card(row) {
    return `<a class="ex-artcard" href="${detailPath(row.id)}"><span class="ex-artimage"><img alt="" loading="lazy" decoding="async" src="${row.image}"><span class="ex-cardpreview" aria-hidden="true"><b>${row.title}</b><span>${row.description}</span></span></span><span class="ex-artdesc"><small>藏品 ${num(row.n)} · ${row.category}</small><strong>${row.title}</strong><span>${row.author}</span></span></a>`;
  }
  function gallery(parts,mount) {
    if (parts[1] && categoryFilters.some(([id]) => id === parts[1])) state.category = parts[1];
    mount.innerHTML = `<article class="fy-page ex-gallery"><header class="ex-intro ex-gallerytop"><span class="fy-eyebrow">01 / 年画展厅</span><h1>纸上的西府</h1><p>从门画、吉祥题材到故事与风俗，近看凤翔木版年画的线、色与寓意。</p><span class="ex-seal" aria-hidden="true">赏<br>印</span></header><label class="ex-search" for="ex-query">${icon("search")}<input id="ex-query" type="search" autocomplete="off" placeholder="搜索作品、作者、题材" aria-label="搜索作品、作者、题材"></label><div class="ex-filters" role="group" aria-label="按题材筛选">${categoryFilters.map(([id,label]) => `<button type="button" data-cat="${id}" aria-pressed="${id === state.category}">${label}</button>`).join("")}</div><p class="ex-count" role="status" aria-live="polite"></p><div class="ex-artgrid"></div><p class="ex-footnote">展品摘自岭南美术馆与陕西非遗公开资料；作者和题名依原始资料标注。</p></article>`;
    const field=mount.querySelector("#ex-query"), count=mount.querySelector(".ex-count"), grid=mount.querySelector(".ex-artgrid");
    field.value=state.query;
    function refresh() {
      const q=state.query.trim().toLowerCase();
      const hits=artworks.filter(row => (state.category === "all" || ({ blessings:/吉祥/, doors:/门画/, stories:/故事/, customs:/风俗/ })[state.category].test(row.category)) && (!q || `${row.title} ${row.author} ${row.category} ${row.description}`.toLowerCase().includes(q)));
      count.textContent=`${hits.length} 件作品`;
      grid.innerHTML=hits.length ? hits.map(card).join("") : `<div class="fy-blank ex-empty"><strong>没有找到相关作品</strong><p>可换个关键词，或清除当前筛选。</p><button type="button" data-clear class="fy-btn soft">清除筛选</button></div>`;
      mount.querySelectorAll("[data-cat]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.cat === state.category)));
    }
    mount.querySelector(".ex-filters").addEventListener("click", e=>{ const b=e.target.closest('[data-cat]'); if(b){ state.category=b.dataset.cat; refresh(); } });
    field.addEventListener("input",e=>{state.query=e.target.value;refresh();});
    grid.addEventListener("click",e=>{if(e.target.closest("[data-clear]")){state.query="";field.value="";state.category="all";refresh();field.focus();}});
    refresh();
  }
  function art(parts,mount) {
    const row=artworks.find(a=>a.id===parts[1]);
    if (!row) { unavailable(mount,"作品未找到","返回展厅","#/gallery");return; }
    const next=artworks[row.n % artworks.length];
    const lesson=lessons.find(l=>l.id===row.lesson);
    mount.innerHTML=`<article class="fy-page ex-detail"><a class="ex-back" href="#/gallery">← 年画展厅</a><header class="ex-intro"><span class="fy-eyebrow">藏品 ${num(row.n)} / ${row.category}</span><h1>${row.title}</h1><p class="ex-credit">${row.author}</p></header><div class="ex-detailgrid"><figure class="ex-figure"><button class="ex-imgbutton" id="ex-zoom" type="button" aria-label="放大查看作品"><img src="${row.image}" alt="《${row.title}》木版年画"><span>${icon("expand")} 看大图</span></button><figcaption>${src(row.source)}</figcaption></figure><div><div class="ex-caption"><span class="ex-annotation">作品解读</span><p>${row.description}</p></div><div class="ex-read"><span class="ex-annotation">慢看一眼</span><p>${row.observe}</p></div><button id="ex-favorite" class="fy-btn soft ex-favorite" type="button"></button></div></div><div class="ex-jumps"><a class="ex-jump" href="${lessonPath(lesson.id)}"><small>相关工艺课</small><strong>${lesson.title}</strong>${icon("turn")}</a><a class="ex-jump" href="${detailPath(next.id)}"><small>下一件作品</small><strong>${next.title}</strong>${icon("turn")}</a></div><dialog class="ex-zoomdialog" aria-labelledby="ex-zoomtitle"><div><h2 id="ex-zoomtitle">${row.title}</h2><form method="dialog"><button type="submit" class="fy-btn soft" aria-label="关闭大图">关闭 ×</button></form></div><img src="${row.image}" alt="《${row.title}》放大图"></dialog></article>`;
    const fav=mount.querySelector("#ex-favorite");
    const refresh=()=>{const active=isFavorite(row.id);fav.setAttribute("aria-pressed",String(active));fav.innerHTML=`${icon("bookmark")} ${active ? "已收藏" : "收藏作品"}`;};
    fav.addEventListener("click",()=>{window.FY?.toggleFavorite?.(row.id);refresh();});
    refresh();
    const dialog=mount.querySelector(".ex-zoomdialog");
    mount.querySelector("#ex-zoom").addEventListener("click",()=>dialog.showModal());
    dialog.addEventListener("click",e=>{if(e.target===dialog){const box=dialog.getBoundingClientRect();if(e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom)dialog.close();}});
  }
  function guide(parts,mount) {
    const read=readSet();
    const total=lessons.filter(l=>read.has(l.id)).length;
    mount.innerHTML=`<article class="fy-page ex-guide"><header class="ex-intro ex-guidetop"><span class="fy-eyebrow">02 / 工艺学堂</span><h1>版上功夫</h1><p>用八节短课认识凤翔年画，再试着把一张画从版上印出来。</p><a class="fy-textlink" href="#/workshop">去试试刻印工坊 →</a><span class="ex-seal" aria-hidden="true">习<br>印</span></header><div class="ex-progress"><label for="ex-lesson-progress">我的学习进度</label><span>${total} / ${lessons.length}</span><progress class="fy-progress" id="ex-lesson-progress" value="${total}" max="${lessons.length}"></progress></div><div class="ex-lessons">${lessons.map((l,i)=>`<a class="ex-lessonrow" href="${lessonPath(l.id)}"><img src="${lessonImage(l)}" alt="" loading="lazy"><div><small>${num(i+1)} / ${l.mins} 分钟 ${read.has(l.id) ? " · 已读" : ""}</small><h2>${l.title}</h2><p>${l.subtitle}</p></div>${icon(read.has(l.id) ? "check":"turn")}</a>`).join("")}</div></article>`;
  }
  function lesson(parts,mount) {
    const i=lessons.findIndex(l=>l.id===parts[1]);
    if (i<0) { unavailable(mount,"课程未找到","返回工艺学堂","#/guide");return; }
    const row=lessons[i], related=artworks.find(a=>a.id===row.art), next=lessons[i+1];
    const current=readSet();
    mount.innerHTML=`<article class="fy-page ex-lesson"><a class="ex-back" href="#/guide">← 工艺学堂</a><header class="ex-intro"><span class="fy-eyebrow">第 ${num(i+1)} 课 / ${row.mins} 分钟</span><h1>${row.title}</h1><p>${row.subtitle}</p></header>${row.video ? `<video class="ex-video" src="${row.video}" controls preload="metadata" playsinline poster="${lessonImage(row)}" aria-label="凤翔年画工艺图文演示短片"></video>` : `<figure class="ex-figure ex-lessonfigure"><img src="${lessonImage(row)}" alt="${row.imageCaption || row.title+"配图"}"><figcaption>${row.imageCaption || "课程配图"} · ${src(row.imageSource || row.source)}</figcaption></figure>`}<div class="ex-lessonbody">${row.sections.map(([h,text],j)=>`<section class="ex-paragraph"><small>${num(j+1)}</small><div><h2>${h}</h2><p>${text}</p></div></section>`).join("")}<div class="ex-read"><span class="ex-annotation">随手练一练</span><p>${row.tip}</p></div><p class="ex-footnote">课程参考：${src(row.source)}</p></div><div class="fy-actions"><button id="ex-read" class="fy-btn" type="button">${current.has(row.id) ? "已读 ✓" : "标记已读"}</button><a href="#/workshop" class="fy-btn soft">去工坊实践</a></div><div class="ex-jumps"><a class="ex-jump" href="${detailPath(related.id)}"><small>看一件作品</small><strong>${related.title}</strong>${icon("turn")}</a><a class="ex-jump" href="${next ? lessonPath(next.id) : "#/guide"}"><small>${next ? "下一课" : "重温工艺课"}</small><strong>${next ? next.title : "返回工艺学堂"}</strong>${icon("turn")}</a></div></article>`;
    const mark=mount.querySelector("#ex-read");mark.disabled=current.has(row.id);
    mark.addEventListener("click",()=>{try{current.add(row.id);localStorage.setItem("fy-read-lessons-v1",JSON.stringify([...current]));mark.textContent="已读 ✓";mark.disabled=true;window.FY?.notify?.("已记录学习进度");}catch{window.FY?.notify?.("浏览器禁止本地存储，学习记录无法保存");}});
  }
  function unavailable(mount,title,label,url) { mount.innerHTML=`<article class="fy-page"><h1>${title}</h1><a class="fy-btn" href="${url}">${label}</a></article>`; }
  const views={gallery,art,guide,lesson};
  window.Explore={artworks,lessons,card,render(parts,mount){if(!Object.hasOwn(views,parts[0]))return false;views[parts[0]](parts,mount);return true;}};
})();

