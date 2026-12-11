(() => {
'use strict';
const essays=[
 {id:'door',title:'从门上进入一张画',image:'tradition',work:'tradition',prompt:'先把两幅门画放在一起看，再选一幅读细节。',steps:[['看朝向','把两幅并排，比较人物面部、身势和目光的朝向。也可切换成单幅，看看脱离成对关系后视觉重心如何变化。','#/art/tradition','并排看秦琼、敬德'],['看满与空','不急着识别人名。试着找出甲衣、轮廓和纸边之间的空隙，观察两幅图在哪里呼应、在哪里留出变化。','#/gallery?compare=1','去藏品比对台'],['回到门画','回到原展厅的门画专题，结合题名和场景理解为什么要成对观看。','#/topic/door','阅读门画艺术']]},
 {id:'motif',title:'从一片鱼鳞读到整幅画',image:'auspice',work:'auspice',prompt:'从重复的小形状，读出一张画是怎样被组织起来的。',steps:[['辨出轮廓','沿《吉庆有余》中鱼的大轮廓看一圈。再找颜色与外轮廓交界的地方，看看墨线如何把色块分开。','#/art/auspice','看《吉庆有余》局部'],['看线条的节奏','留意鳞片和装饰细部的重复。放大时看单条墨线，缩回整图再看重复线条形成的整体。','#/topic/motifs','阅读纹样专题'],['用教学色版验证','先只看线版，再加上一层色版。比较一层色加入后哪里变化。鱼纹教学印样用来说明分版关系。','#/workshop/print/fish','试印鱼纹']]},
 {id:'color',title:'让朱红回到线里',image:'rubbing',work:'master',prompt:'选择一张错位样，找出颜色是怎样跑出轮廓的。',steps:[['找边缘','看短片中木版和印张出现的画面。先观察物件与步骤，再认电子工坊里相应的线版和色版。','#/lesson/video','看工艺图文短片'],['交换参照','在新对照台保留同一个图样。先只改红版横向偏移，保持纸色不动，然后只改纸色，比较两种变化。','#/color-lab','打开套色对照台'],['留下依据','在对版工坊把没有对准的样张和对齐后的印作分别保存。给样张写一两句展签，记录看到了什么。','#/workshop/print/fish','进入对版试印']]},
 {id:'maker',title:'把目光移到木版背后',image:'portrait',work:'flowers',prompt:'把一件作品、传承人图像和工艺资料对着读。',steps:[['先看资料','从项目里的传承人物资料出发，只把资料明确标注的作者、作品和工艺信息记下来。','#/topic/masters','阅读传承人物'],['再看一件署名作品','在《倩女寻梅 佳人爱菊》的展签中核对作品出处，再比较枝条走向怎样组织左右画面的视线。','#/art/flowers','看作品与出处'],['把三件作品编成一个主题','从藏品里选择自己关心的线索，写一段短展签。把图像中能看到的内容和自己的解释分开。','#/curation','创建个人专题']]}
];
const glossary=[
 ['线版','主要轮廓与细线印出的那一版。在教学印样中，关闭色版后可单独观察它。','lesson/color'],['色版','在分版套色示意中，为指定区域留下某一层颜色的版。','color-lab'],['对版','印到同一张纸的不同版，需要在位置上对齐。错位会让色块相对轮廓发生偏移。','workshop/print/fish'],['试印','先印一张样子观察效果。本 App 可记录不同对版位置留下的样张用于比较。','workshop/print/fish'],['起稿刻版','从画稿到制版的工艺专题。可对照图案、版面和印张来看。','topic/drawing'],['套印与染填','在工艺资料中分别观察转印的颜色与后续染填。教学示意中的层数、版序只适用于当前图样。','topic/printing'],['展签','介绍一件作品的短文字。先列出能核实的来源，再写自己的观察。','curation']
];
const slides=[
 ['开场：一张画，怎样印到纸上？','用一张藏品提出问题','images/auspice.jpg','art/auspice','打开藏品','指给观众看朱红和墨线相交的位置，问大家：如果其中一层印偏了一点，会先从哪里看出来？'],
 ['拆开看：把一张画分成几层','用同一图样观察色层','images/rubbing.jpg','color-lab','打开对照台','先单看线版，再打开一层色版。先保持其他条件相同，只改红版的位置。'],
 ['动手试：先错印，再对准','在手机里模拟对版','images/studio.jpg','workshop/print/fish','进入试印','保存初次试印，移动纸张，压完四层后比较。请观众指出调整前后的不同。'],
 ['留下记录：从样张到展签','让过程可以回看','images/seasons.jpg','library','打开印匣','把试印样和成画分开看；如果设备上还没有印作，可以在工坊即时制作。'],
 ['验证：观众到底理解了什么','用同一组理解题记录','images/tradition.jpg','research','打开答辩观察','分别体验图解或试印，再回答同样的题。现场记录只用于观察，结论需要结合样本和条件解释。']
];
const escape=s=>window.FY.escape(s),a=(route,label,style='')=>`<a class="fy-btn ${style}" href="#/${route}">${label}</a>`;
function renderReading(mount,parts){
 const article=essays.find(row=>row.id===parts[1]);
 if(article){mount.innerHTML=`<article class="fy-page fy-rd"><a class="fy-textlink" href="#/reading">全部看画笔记</a><p class="fy-eyebrow">看画笔记 · ${article.steps.length} 个观察</p><h1>${article.title}</h1><p>${article.prompt}</p><a class="fy-rd-visual" href="#/art/${article.work}"><img src="images/${article.image}.jpg" alt="${article.title}配图"></a><div class="fy-rd-reading">${article.steps.map(([title,text,path,label])=>`<section class="fy-panel"><h2>${title}</h2><p>${text}</p><a class="fy-textlink" href="${path}">${label}</a></section>`).join('')}</div>${a('reading','返回看画笔记','soft')}</article>`;return;}
 mount.innerHTML=`<div class="fy-page fy-rd"><div class="fy-eyebrow">READING ROOM / 阅读室</div><h1>看画笔记</h1><p>从藏品细节、手艺人和印张进入凤翔年画。每条路线都能回到原展品或工艺专题。</p><div class="fy-rd-grid">${essays.map(p=>`<a class="fy-work fy-rd-card" href="#/reading/${p.id}"><img src="images/${p.image}.jpg" alt="${p.title}配图" loading="lazy"><strong>${p.title}</strong><small>${p.prompt}</small></a>`).join('')}</div><section class="fy-panel fy-rd-glossary"><h2>工艺术语随手查</h2><label>输入术语或关键词<input type="search" id="fy-rd-query" placeholder="例如：线版、错位" autocomplete="off"></label><p class="fy-note" id="fy-rd-count" role="status"></p><dl id="fy-rd-words"></dl></section></div>`;
 const input=mount.querySelector('#fy-rd-query'),list=mount.querySelector('#fy-rd-words'),count=mount.querySelector('#fy-rd-count');
 const draw=()=>{const q=input.value.trim().toLowerCase();const found=glossary.filter(([term,desc])=>(term+desc).toLowerCase().includes(q));list.innerHTML=found.map(([term,desc,to])=>`<dt><a class="fy-textlink" href="#/${to}">${term}</a></dt><dd>${desc}</dd>`).join('');count.textContent=found.length?`${found.length} 个术语`:'没有找到，试试「试印」或「色版」。';};input.addEventListener('input',draw);draw();
}
function renderShowcase(mount,parts){
 const indexes=/^[1-5]$/;const i=indexes.test(parts[1]||'')?Number(parts[1])-1:0;const [title,subtitle,image,route,label,note]=slides[i];
 mount.innerHTML=`<section class="fy-page fy-rd fy-presentation" aria-labelledby="showcase-title"><p class="fy-eyebrow">凤印 / 答辩展示 · ${i+1} / ${slides.length}</p><h1 id="showcase-title">${escape(title)}</h1><p>${escape(subtitle)}</p><div class="fy-pres-body"><figure class="fy-rd-visual"><img src="${image}" alt="${escape(subtitle)}"></figure><div class="fy-panel fy-pres-note"><h2>现场演示提示</h2><p>${escape(note)}</p><div class="fy-actions">${a(route,escape(label))}<button type="button" class="fy-btn soft" id="fy-pres-full">全屏展示</button></div><p class="fy-note" id="fy-pres-state" role="status"></p></div></div><nav class="fy-actions fy-pres-controls" aria-label="展示翻页">${i?a('showcase/'+i,'上一段','soft'):'<span></span>'}${i<slides.length-1?a('showcase/'+(i+2),'下一段'):a('showcase/1','返回开场','soft')}</nav><ol class="fy-pres-index">${slides.map(([item],n)=>`<li><a href="#/showcase/${n+1}"${i===n?' aria-current="step"':''}>${escape(item.split('：')[0])}</a></li>`).join('')}</ol></section>`;
 const full=mount.querySelector('#fy-pres-full'),status=mount.querySelector('#fy-pres-state');
 full.hidden=!document.documentElement.requestFullscreen||!document.fullscreenEnabled;
 full.addEventListener('click',async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();status.textContent='已退出全屏。';}else{await document.documentElement.requestFullscreen();status.textContent='按 Esc 可退出全屏。';}full.textContent=document.fullscreenElement?'退出全屏':'全屏展示';}catch{status.textContent='当前浏览器无法进入全屏，可使用正常窗口展示。';}});
 if(document.fullscreenElement)full.textContent='退出全屏';
 mount.querySelector('.fy-presentation').addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const next=e.key==='ArrowRight'&&i<slides.length-1?i+2:e.key==='ArrowLeft'&&i>0?i:0;if(next){e.preventDefault();window.FY.go('showcase/'+next);requestAnimationFrame(()=>mount.querySelector('.fy-pres-controls a:last-child')?.focus());}});
}
window.ExhibitionPaths={renderReading,renderShowcase};
})();
