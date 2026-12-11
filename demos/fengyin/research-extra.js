(() => {
  'use strict';
  const key='fengyin.v1.research-observations', protocol='fengyin-registration-v1', max=500;
  const pathNames={static:'静态图解',interactive:'交互试印'};
  const experienceNames={first:'首次接触',known:'以前接触过',none:'未填写'};
  const assignmentNames={random:'随机分配',manual:'自主选择'};
  const layers=['赭黄版','朱红版','墨绿版','墨线版'], printOrder=[1,2,3,0];
  const cue='共同观察任务：比较朱红色块和墨线轮廓。留意纸与印版的位置、不同色块出现的先后，以及哪些印迹由线版留下。';
  const sampleNote='采用同一幅鱼纹教学印样。此处的顺序是这次演示所用流程。';
  const questions=[
    {prompt:'这个示例中，从错位试样到成画的合理顺序是什么？',options:['逐层压印 → 试出错位样 → 调整对版','试出错位样 → 调整对版 → 逐层压印','调整对版 → 逐层压印 → 再试出错位样'],correct:1,explain:'先观察试样，调整纸与印版的相对位置，再依次把几块版印到同一张纸上。'},
    {prompt:'试样的朱红色块比墨线轮廓向右偏，先检查什么？',options:['加深朱红颜料','换一张更厚的纸','核对朱红版与纸张的定位'],correct:2,explain:'颜料和纸张本身的变化无法修正色块的位置；先查定位，才能让色块对回轮廓。'},
    {prompt:'什么共同组成这张有颜色的完整印样？',options:['墨线版负责轮廓，各色版印入各自负责的区域','只靠线版一次印出全部色块','每块色版都会重复整幅画'],correct:0,explain:'不同版留下不同的印迹。轮廓和色块在纸上叠合，组成最终的画面。'}
  ];
  function readRows(){
    const raw=JSON.parse(localStorage.getItem(key)??'[]');
    if(!Array.isArray(raw))throw new Error('Invalid response store');
    return raw.filter(r=>r?.version===protocol&&Object.hasOwn(pathNames,r.path)&&Object.hasOwn(experienceNames,r.experience)&&Object.hasOwn(assignmentNames,r.assignment)&&Array.isArray(r.answers)&&r.answers.length===questions.length&&r.answers.every((v,i)=>Number.isInteger(v)&&v>=0&&v<questions[i].options.length)&&[r.studySeconds,r.answerSeconds].every(v=>Number.isInteger(v)&&v>=0&&v<=3600));
  }
  const button=(action,label,kind='')=>`<button type="button" class="fy-btn${kind?' '+kind:''}" data-re-action="${action}">${label}</button>`;
  const canvas=(id,desc)=>`<canvas width="480" height="352" data-re-print="${id}" role="img" aria-label="${desc}">${desc}</canvas>`;
  const elapsed=t=>Math.max(0,Math.min(3600,Math.round((performance.now()-t)/1000)));
  const scoreOf=answers=>answers.filter((value,i)=>value===questions[i].correct).length;
  function csv(rows){
    const table=[['方案版本','学习路径','分组方式','接触经历','工序题是否正确','错位题是否正确','版层题是否正确','总分','学习用时秒','答题用时秒'],...rows.map(r=>[protocol,pathNames[r.path],assignmentNames[r.assignment],experienceNames[r.experience],...r.answers.map((v,i)=>Number(v===questions[i].correct)),scoreOf(r.answers),r.studySeconds,r.answerSeconds])];
    return '\ufeff'+table.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n';
  }
  function exportRows(rows){
    const url=URL.createObjectURL(new Blob([csv(rows)],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='凤印-答辩观察.csv';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function render(mount){
    mount.innerHTML=`<article class="fy-page fy-research"><div class="fy-eyebrow">凤印工坊 / 毕业设计</div><h1>答辩观察</h1><p>用「对版与逐层套印」做一次小型体验观察。选择一条路径，再答相同的三道理解题。</p><div class="fy-re-stage"></div><section class="fy-panel fy-re-records" aria-labelledby="fy-re-record-heading"><h2 id="fy-re-record-heading">本机观察记录</h2><p data-re-count></p><p class="fy-note">仅保存明确同意留存的选项、路径和耗时，不记录姓名、联系方式或账户。研究结论需要另外分析，记录数不代表独立人数。</p><div class="fy-actions">${button('export','导出 CSV','soft')}${button('ask-clear','清空观察记录','soft')}</div><div class="fy-re-clear" hidden><p>只清空此浏览器的答辩观察记录。是否清空？</p><div class="fy-actions">${button('clear','确认清空')}${button('cancel-clear','保留记录','soft')}</div></div><p data-re-record-status role="status" class="fy-note"></p></section></article>`;
    const host=mount.querySelector('.fy-research'),stage=host.querySelector('.fy-re-stage');
    const get=s=>host.querySelector(s);
    const focus=s=>stage.querySelector(s)?.focus();
    const paint=(name,opts)=>window.PracticeExtra?.paint(stage.querySelector(`[data-re-print="${name}"]`),'fish',opts);
    let path,assignment,experience='none',start,answerStart,studySeconds,record=null,saved=false;
    let x,y,count,step;
    function records(message=''){
      let rows=[];
      try{rows=readRows();get('[data-re-count]').textContent=`静态图解 ${rows.filter(r=>r.path==='static').length} 份 · 交互试印 ${rows.filter(r=>r.path==='interactive').length} 份`;}catch{get('[data-re-count]').textContent='无法读取本机记录。';}
      get('[data-re-action=export]').disabled=!rows.length;get('[data-re-action=ask-clear]').disabled=!rows.length;
      get('[data-re-record-status]').textContent=message;
    }
    function selection(moveFocus){
      record=null;saved=false;
      stage.innerHTML=`<section class="fy-panel fy-re-choose" aria-labelledby="fy-re-select-heading"><h2 id="fy-re-select-heading" tabindex="-1">选一条体验路径</h2><p>演示时可以任选。若要做两组观察，建议每人只走一条路径，独立作答，并尽量统一环境与提示。</p><label for="fy-re-experience">以前是否接触过木版年画？（可不填）</label><select id="fy-re-experience"><option value="none">不填写</option><option value="first">首次接触</option><option value="known">以前接触过</option></select><div class="fy-actions">${button('random','随机分配路径')}${button('static','阅读静态图解','soft')}${button('interactive','操作一轮试印','soft')}</div><p class="fy-note">两条路径使用同一图样和题目。随机分配不保证小样本人数相同。</p></section>`;
      if(moveFocus)focus('h2');
    }
    function header(){return `<div class="fy-re-led"><div class="fy-eyebrow">学习路径 / ${pathNames[path]}</div><h2 id="fy-re-study-heading" tabindex="-1">观察同一张印样</h2><p>${cue}</p><p class="fy-note">${sampleNote}</p></div>`;}
    function staticMode(){
      stage.innerHTML=`<section class="fy-panel" aria-labelledby="fy-re-study-heading">${header()}<div class="fy-re-samples"><figure>${canvas('offset','朱红色块向右、向上偏离墨线')}<figcaption><strong>错位试样</strong><span>朱红从墨线边缘偏出。</span></figcaption></figure><figure>${canvas('aligned','朱红色块回到相应墨线范围，保留定位标记')}<figcaption><strong>调整对版</strong><span>核对定位，让两处版标重合。</span></figcaption></figure><figure>${canvas('final','赭黄、朱红、墨绿、墨线叠合的鱼纹成画')}<figcaption><strong>逐层套印</strong><span>不同印迹叠在同一张纸上。</span></figcaption></figure></div><p>本次演示依次使用赭黄版、朱红版、墨绿版和墨线版。前三块填入不同区域，墨线版留下轮廓。</p><div class="fy-actions">${button('questions','看完了，开始答题')}${button('startover','返回选路径','soft')}</div></section>`;
      paint('offset',{layers:[2,0],offset:{x:22,y:-15}});paint('aligned',{layers:[2,0],mark:true});paint('final',{layers:printOrder});focus('h2');
    }
    function interactive(){
      const final=step==='final',adjust=step==='adjust',align=adjust||step==='misaligned',press=step==='press';
      stage.innerHTML=`<section class="fy-panel">${header()}<div class="fy-re-workbench"><figure>${canvas('board','鱼纹印样互动预览')}<figcaption><span data-re-board-caption></span></figcaption></figure><div class="fy-re-controls">${align?`<label for="fy-re-x">横向调整 <output id="fy-re-x-value" for="fy-re-x">${x}</output></label><input id="fy-re-x" type="range" min="-32" max="32" value="${x}"><label for="fy-re-y">纵向调整 <output id="fy-re-y-value" for="fy-re-y">${y}</output></label><input id="fy-re-y" type="range" min="-32" max="32" value="${y}"><p>移动两个滑块，也可以用方向键逐格调节，让红色版标与深色版标重合。</p>${button('check','检查对版')}`:press?`<progress class="fy-progress" aria-label="套印进度" value="${count}" max="4"></progress><p>已压印 ${count} / 4 版。${count<4?'下一版：'+layers[count]+'。':'四层印迹都已完成。'}</p>${count<4?button('press','压印'+layers[count]):button('reveal','揭纸看成画')}`:final?'<p>比较配色区域与墨线轮廓：套印后，它们留在同一张纸上。</p>':`<p>第一张试样会让你看见尚未对版的效果。</p>${button('trial','压印一张错位样')}`}</div></div><p class="fy-note" role="status" data-re-live>${step==='misaligned'?'两个版标还没重合。继续调整，再检查一次。':''}</p><div class="fy-actions">${final?button('questions','开始答题'):''}${button('startover','返回选路径','soft')}</div></section>`;
      updateBoard();
    }
    function updateBoard(){
      const align=step==='adjust'||step==='misaligned',isStack=step==='press'||step==='final';
      const stack=isStack?printOrder.slice(0,count):[2,0];
      const caption=align?'对版台 · 让红色版标向深色版标靠拢':isStack?('套印进度：'+count+' / 4 版'):'初始位置 · 朱红偏离墨线';
      get('[data-re-board-caption]').textContent=caption;
      get('[data-re-print="board"]').setAttribute('aria-label',caption);
      paint('board',{layers:stack,offset:{x,y},mark:align});
    }
    function begin(newPath){
      experience=Object.hasOwn(experienceNames,get('#fy-re-experience')?.value)?get('#fy-re-experience').value:'none';
      path=newPath==='random'?(Math.random()<.5?'static':'interactive'):newPath;
      assignment=newPath==='random'?'random':'manual';start=performance.now();
      if(path==='static')staticMode();else{x=22;y=-15;count=0;step='intro';interactive();focus('h2');}
    }
    function showQuiz(){
      studySeconds=elapsed(start);answerStart=performance.now();
      stage.innerHTML=`<form class="fy-re-quiz"><h2 tabindex="-1">三道理解题</h2><p>请选择符合这次演示的选项。提交后可看解释，再决定是否留存。</p>${questions.map(({prompt,options},i)=>`<fieldset class="fy-panel"><legend>${i+1} · ${prompt}</legend>${options.map((opt,n)=>`<label class="fy-quiz-option"><input type="radio" name="q${i}" value="${n}" required> ${opt}</label>`).join('')}</fieldset>`).join('')}<div class="fy-actions"><button type="submit" class="fy-btn">提交观察结果</button>${button('startover','返回选路径','soft')}</div></form>`;
      focus('h2');
    }
    function result(answers){
      record={version:protocol,path,assignment,experience,answers,studySeconds,answerSeconds:elapsed(answerStart)};
      stage.innerHTML=`<section class="fy-panel fy-re-results"><h2 tabindex="-1">答对 ${scoreOf(answers)} / ${questions.length} 题</h2><ul>${questions.map((q,i)=>`<li><strong>${answers[i]===q.correct?'答对了':'可以再看一下'} · ${q.prompt}</strong><p>${q.explain}</p></li>`).join('')}</ul><label class="fy-quiz-option"><input type="checkbox" id="fy-re-consent"> 我愿意将本次匿名作答保存到此浏览器。</label><div class="fy-actions">${button('save','保存这份记录')}${button('startover','开始下一轮','soft')}</div><p data-re-result-status role="status" class="fy-note"></p></section>`;
      focus('h2');
    }
    host.addEventListener('submit',e=>{
      if(!e.target.matches('.fy-re-quiz'))return;
      e.preventDefault();const form=new FormData(e.target);
      if(!questions.every((q,i)=>form.has('q'+i)))return;
      result(questions.map((_,i)=>Number(form.get('q'+i))));
    });
    host.addEventListener('input',e=>{
      if(e.target.id!=='fy-re-x'&&e.target.id!=='fy-re-y')return;
      const id=e.target.id;if(id==='fy-re-x')x=Number(e.target.value);else y=Number(e.target.value);
      get(`#${id}-value`).value=e.target.value;
      const live=get('[data-re-live]');if(live.textContent)live.textContent='';
      updateBoard();
    });
    const focusAction=a=>focus(`[data-re-action="${a}"]`);
    host.addEventListener('click',e=>{
      const a=e.target.closest('[data-re-action]')?.dataset.reAction;
      if(['static','interactive','random'].includes(a))begin(a);
      else if(a==='startover')selection(true);
      else if(a==='questions')showQuiz();
      else if(a==='trial'){step='adjust';interactive();focus('#fy-re-x');}
      else if(a==='check'){
        if(Math.abs(x)>2||Math.abs(y)>2){step='misaligned';get('[data-re-live]').textContent='两个版标还没重合。继续调整，再检查一次。';return;}
        x=y=0;step='press';interactive();focusAction('press');
      }else if(a==='press'){count++;interactive();focusAction(count===4?'reveal':'press');}
      else if(a==='reveal'){step='final';interactive();focusAction('questions');}
      else if(a==='save'&&record&&!saved){
        const status=get('[data-re-result-status]'),consent=get('#fy-re-consent');
        if(!consent.checked){status.textContent='请先勾选留存同意，或直接开始下一轮。';consent.focus();return;}
        try{
          const rows=readRows();if(rows.length>=max){status.textContent='已到本机记录上限。请先导出已有记录。';return;}
          localStorage.setItem(key,JSON.stringify([...rows,record]));
          saved=true;get('[data-re-action=save]').disabled=true;consent.disabled=true;
          status.textContent='已保存匿名观察记录。';records();
        }catch{status.textContent='浏览器未能保存记录；本次得分仍可查看。';}
      }else if(a==='export'){
        try{const rows=readRows();if(rows.length)exportRows(rows);}catch{records('无法导出本机记录。');}
      }else if(a==='ask-clear'){
        get('.fy-re-clear').hidden=false;get('[data-re-action=cancel-clear]').focus();
      }else if(a==='cancel-clear'){
        get('.fy-re-clear').hidden=true;get('[data-re-action=ask-clear]').focus();
      }else if(a==='clear'){
        try{localStorage.removeItem(key);get('.fy-re-clear').hidden=true;records('观察记录已清空。');get('#fy-re-record-heading').setAttribute('tabindex','-1');get('#fy-re-record-heading').focus();}catch{records('未能清空本机记录。');}
      }
    });
    selection(false);records();
  }
  window.ResearchExtra={render};
})();
