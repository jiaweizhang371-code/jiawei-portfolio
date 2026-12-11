(() => {
'use strict';
const recentKey='fengyin.v1.recent-exhibit';
const ids=['tradition','auspice','butterfly','officials','liuhai','seasons'];
const periods=[['春信展签','从《四时报喜》看不同区域里的花卉与吉祥纹样。','seasons'],['夏意展签','看《吉庆有余》中，鱼、童子与装饰怎样围成一张画。','auspice'],['秋色展签','从《四时报喜》找一处反复出现的花样。','seasons'],['冬日展签','从门神成组的构图，读一读迎新时的祝愿。','tradition']];
function dates(now=new Date()){
 const month=new Intl.DateTimeFormat('en',{month:'numeric',timeZone:'Asia/Shanghai'}).format(now);
 const gregorian=Object.fromEntries(new Intl.DateTimeFormat('en',{year:'numeric',month:'numeric',day:'numeric',timeZone:'Asia/Shanghai'}).formatToParts(now).map(p=>[p.type,p.value]));
 const day=Math.floor(Date.UTC(Number(gregorian.year),Number(gregorian.month)-1,Number(gregorian.day))/864e5);
 let lunar=[];try{lunar=new Intl.DateTimeFormat('zh-CN-u-ca-chinese',{timeZone:'Asia/Shanghai',month:'long',day:'numeric'}).formatToParts(now);}catch{}
 const lm=lunar.find(x=>x.type==='month')?.value,ld=Number(lunar.find(x=>x.type==='day')?.value);
 const season=lm==='正月'&&ld===15?['元宵展签','从年画里的吉祥题材，看正月的节日祝愿。','auspice']:lm==='正月'&&ld>=1&&ld<=7?['新春展签','从一对门画读新年的迎祥与守护。','tradition']:periods[Math.floor((Number(month)%12)/3)];
 return {id:ids[Number.isInteger(day)?day%ids.length:0],season};
}
function linkFor(r,id){
 const row=(r==='art'?window.Explore?.artworks:r==='lesson'?window.Explore?.lessons:[])?.find(i=>i.id===id);
 return row?{route:`#/${r}/${row.id}`,title:row.title}:null;
}
function remember(r,id){if(!linkFor(r,id))return;try{localStorage.setItem(recentKey,JSON.stringify({r,id}));}catch{}}
function continuation(){
 const draft=window.PracticeExtra?.getDrafts?.()[0];
 if(draft&&/^#\/workshop\/print\/(fish|peony|fruit)$/.test(draft.route))return {route:draft.route,title:draft.title,kind:'未完成的印作'};
 try{const x=JSON.parse(localStorage.getItem(recentKey));const entry=linkFor(x?.r,x?.id);return entry?{...entry,kind:'上次看到的展签'}:null;}catch{return null;}
}
function render(mount){
 const resume=mount.querySelector('#fy-home-resume'),stage=mount.querySelector('#fy-home-states'),esc=window.FY.escape;
 const [dateLabel,note,featured]=dates().season,entry=linkFor('art',featured),last=continuation();
 if(resume&&entry){resume.className='fy-picks';resume.innerHTML=`<div class="fy-pick"><span class="fy-eyebrow">${esc(dateLabel)}</span><p>${esc(note)}</p><a class="fy-textlink" href="${entry.route}">${esc(entry.title)}</a> <a class="fy-textlink" href="#/topic/customs">读岁时民俗</a></div>${last?`<div class="fy-pick"><span class="fy-eyebrow">${esc(last.kind)}</span><p>${esc(last.title)}</p><a class="fy-textlink" href="${last.route}">${last.kind==='未完成的印作'?'接着印':'接着看'}</a></div>`:''}`;}
 if(!stage||!window.PracticeExtra?.paint)return;
 stage.innerHTML=`<figure class="fy-stateboard"><div class="fy-statecanvas"><canvas width="480" height="430" role="img" aria-label="鱼纹教学印样"></canvas></div><figcaption><span class="fy-eyebrow">案上印样</span><h3>同一张画的三种样子</h3><div class="fy-statetabs" role="group" aria-label="选择印样状态"><button type="button" data-state="0" aria-pressed="true">木版</button><button type="button" data-state="1" aria-pressed="false">墨线</button><button type="button" data-state="2" aria-pressed="false">彩印</button></div><p data-stage-note aria-live="polite"></p><a class="fy-textlink" href="#/art/auspice">看鱼纹藏品</a><a class="fy-textlink" href="#/workshop/print/fish">试印鱼纹</a><small>鱼纹为教学示意，非藏品原版复刻。</small></figcaption></figure>`;
 const canvas=stage.querySelector('canvas'),choices=Array.from(stage.querySelectorAll('[data-state]')),notes=['先看木版上的轮廓和反向图案。','先留下一张单色线样，对照线条和留白。','叠上色层后再看，哪些地方仍由墨线界定？'];
 const select=i=>{
  i=Math.max(0,Math.min(2,i));choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));stage.querySelector('[data-stage-note]').textContent=notes[i];canvas.setAttribute('aria-label','鱼纹教学印样：'+choices[i].textContent);
  window.PracticeExtra.paint(canvas,'fish',i===0?{wood:true,layers:[0]}:i===1?{layers:[0]}:{layers:[1,2,3,0]});
 };
 let x=null;canvas.addEventListener('pointerdown',e=>{x=e.clientX;});canvas.addEventListener('pointercancel',()=>{x=null;});canvas.addEventListener('pointerup',e=>{if(x!==null&&Math.abs(e.clientX-x)>25)select(choices.findIndex(b=>b.getAttribute('aria-pressed')==='true')+(e.clientX<x?1:-1));x=null;});choices.forEach((b,i)=>b.onclick=()=>select(i));select(0);
}
function renderSources(mount){
 const section=mount.querySelector('.fy-page'),esc=window.FY.escape;
 if(!section)return;
 section.insertAdjacentHTML('beforeend',`<details class="fy-panel fy-sources"><summary>查看素材台账</summary><p>实物图像、工艺资料与 App 教学示意分别列出。图像可在展签查看出处；年代、作者或授权状态未能核实的，以原出处为准。台账的收录不代表取得再发布授权。</p><ul>${(window.Explore?.artworks||[]).map(row=>`<li><a class="fy-textlink" href="#/art/${esc(row.id)}">${esc(row.title)}</a> · 查看图像出处与展签</li>`).join('')}<li><a class="fy-textlink" href="#/lesson/makers">传承人图像</a> · 肖像及工艺资料的出处见课程</li><li><a class="fy-textlink" href="#/lesson/video">工艺图文演示</a> · 资料图与屏幕字幕</li><li><a class="fy-textlink" href="#/workshop/print/fish">工坊教学图样</a> · App 内绘制的分版示意，与馆藏原版区分</li></ul></details>`);
}
window.HomeExtra={render,remember,daily:dates,renderSources};
})();
