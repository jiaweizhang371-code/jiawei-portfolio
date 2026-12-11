(() => {
  'use strict';
  const key='fengyin.v1.prints';
  const design=/^(fish|peony|fruit)$/;
  const image=s=>typeof s==='string'&&/^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(s);
  const announce=s=>window.FY?.notify?.(s);
  const node=(tag,text,className)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(className)e.className=className;return e;};
  function rows(){try{const a=JSON.parse(localStorage.getItem(key));return Array.isArray(a)?a:[];}catch{return [];}}
  const labelOf=x=>({title:typeof x?.label?.title==='string'?x.label.title.slice(0,32):'',notes:typeof x?.label?.notes==='string'?x.label.notes.slice(0,180):'',updatedAt:typeof x?.label?.updatedAt==='string'?x.label.updatedAt:''});
  const display=x=>labelOf(x).title||x.title||'我的年画';
  const time=x=>{const t=Date.parse(x);return Number.isFinite(t)?t:0;};
  function date(x){return time(x)?new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',dateStyle:'medium',timeStyle:'short'}).format(new Date(x)):'日期未记录';}
  const kind=x=>x.kind==='trial'?'试印样':'成画';
  const link=x=>{const a=node('a',display(x),'fy-textlink');a.href='#/print/'+encodeURIComponent(x.id);return a;};
  function setLabel(id,title,notes){
    try{
      const current=rows(), row=current.find(x=>x?.id===id);
      if(!row)return false;
      if(title||notes)row.label={title,notes,updatedAt:new Date().toISOString()};else delete row.label;
      localStorage.setItem(key,JSON.stringify(current));return row;
    }catch{return false;}
  }
  function cardImage(x){const img=node('img');img.src=x.image;img.alt=display(x)+' · '+kind(x);img.loading='lazy';return img;}
  function timeline(panel,print){
    const records=design.test(print.design||'')?rows().filter(x=>x?.design===print.design&&typeof x.id==='string'&&image(x.image)):[];
    if(records.length<2)return;
    const container=node('section',null,'fy-panel fy-pn-related');
    const h=node('h2','同纹样印迹');container.append(h,node('p','按保存时间回看同一教学纹样的试印样与成画。记录来自本机制作，可能属于不同次练习。','fy-note'));
    const other=records.filter(x=>x.id!==print.id&&kind(x)!==kind(print)).sort((a,b)=>Math.abs(time(a.date)-time(print.date))-Math.abs(time(b.date)-time(print.date)))[0];
    if(other){
      const compare=node('div',null,'fy-pn-compare');
      const pair=print.kind==='trial'?[print,other]:[other,print];
      for(const row of pair){
        const fig=node('figure'), info=node('figcaption');
        info.append(node('b',kind(row)),row.id===print.id?node('span','当前印作'):link(row));fig.append(cardImage(row),info);compare.append(fig);
      }
      container.append(compare);
    }
    const list=node('ol',null,'fy-pn-timeline');
    const sorted=records.sort((a,b)=>time(b.date)-time(a.date));
    const visible=sorted.slice(0,8);
    if(!visible.some(x=>x.id===print.id)){visible.splice(7,1,print);visible.sort((a,b)=>time(b.date)-time(a.date));}
    for(const row of visible){const li=node('li');li.append(row.id===print.id?node('strong','当前印作 · '+display(row)):link(row),node('small',kind(row)+' · '+date(row.date)));list.append(li);}
    container.append(list);
    if(records.length>8){const more=node('a','查看完整印样档案','fy-textlink');more.href='#/library';container.append(more);}
    panel.after(container);
  }
  function wrap(c,text,maxWidth){
    return String(text).split('\n').flatMap(p=>{
      const lines=[];let line='';for(const ch of p){if(line&&c.measureText(line+ch).width>maxWidth){lines.push(line);line='';}line+=ch;}lines.push(line);return lines;
    });
  }
  async function exportLabel(print){
    const cv=node('canvas');cv.width=1080;
    const c=cv.getContext('2d');if(!c)throw Error('Unavailable canvas');
    const art=await new Promise((ok,no)=>{const img=new Image();img.onload=()=>ok(img);img.onerror=no;img.src=print.image;});
    if(!art.naturalWidth||!art.naturalHeight)throw Error('Image could not be decoded');
    const titleFont='bold 42px "Microsoft YaHei", serif', notesFont='27px "Microsoft YaHei", sans-serif';
    c.font=titleFont;const title=wrap(c,display(print),910).slice(0,2);
    c.font=notesFont;const notes=labelOf(print).notes.replace(/\n(?:[\t ]*\n){2,}/g,'\n\n'), noteLines=notes?wrap(c,notes,920):[];
    const meta=850+title.length*52;
    cv.height=Math.max(1110,meta+46+noteLines.length*34+58);
    c.fillStyle='#F4EFDF';c.fillRect(0,0,1080,cv.height);c.strokeStyle='#B69A65';c.lineWidth=2;c.strokeRect(38,38,1004,cv.height-76);
    c.fillStyle='#A92E27';c.fillRect(74,76,45,45);c.font='bold 27px SimSun, serif';c.fillStyle='#FFF8EB';c.fillText('印',82,108);
    c.font='600 25px "Microsoft YaHei", sans-serif';c.fillStyle='#355343';c.fillText('凤印  /  我的印作',136,109);
    c.fillStyle='#FFF9ED';c.fillRect(74,150,932,644);
    const scale=Math.min(872/art.naturalWidth,584/art.naturalHeight),w=art.naturalWidth*scale,h=art.naturalHeight*scale;
    c.drawImage(art,(1080-w)/2,150+(644-h)/2,w,h);
    c.font=titleFont;c.fillStyle='#24231F';title.forEach((s,i)=>c.fillText(s,75,850+i*52));
    c.font='25px "Microsoft YaHei", sans-serif';c.fillStyle='#686459';c.fillText(kind(print)+'  ·  '+date(print.date)+'  ·  本机教学体验',76,meta);
    c.font=notesFont;c.fillStyle='#24231F';
    noteLines.forEach((s,i)=>c.fillText(s,76,meta+46+i*34));
    const blob=await new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(Error('PNG encoding failed')),'image/png'));
    const url=URL.createObjectURL(blob), a=node('a');a.href=url;a.download='凤印-印作展签.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function render(mount,print){
    const page=mount?.querySelector('.fy-page');
    if(!page||page.querySelector('.fy-pn-card')||typeof print?.id!=='string'||!image(print.image))return false;
    const panel=node('section',null,'fy-panel fy-pn-card');
    panel.innerHTML=`<div class="fy-eyebrow">PRINT LABEL</div><h2>为印作留张展签</h2><div class="fy-pn-preview"><strong></strong><p class="fy-note fy-pn-meta"></p><p class="fy-pn-note"></p></div><details><summary>编辑印作展签</summary><form><label>印作题名 <small>选填</small><input type="text" name="title" maxlength="32" placeholder="留空时使用印作原名"></label><label>试印笔记 <small>选填</small><textarea name="notes" maxlength="180" rows="4" placeholder="哪里发生了偏移？调整后有什么变化？"></textarea></label><div class="fy-actions"><button class="fy-btn" type="submit">保存展签</button></div><p class="fy-pn-status fy-note" role="status">展签保存在当前浏览器。</p></form></details><div class="fy-actions"><button class="fy-btn soft fy-pn-export" type="button">下载展签 PNG</button></div>`;
    page.append(panel);
    const form=panel.querySelector('form'), name=form.elements.namedItem('title'), notes=form.elements.namedItem('notes'), exportButton=panel.querySelector('.fy-pn-export'), msg=panel.querySelector('.fy-pn-status');
    let active=print;
    function sync(){const label=labelOf(active);name.value=label.title;notes.value=label.notes;panel.querySelector('.fy-pn-preview strong').textContent=display(active);panel.querySelector('.fy-pn-meta').textContent=kind(active)+' · '+date(active.date)+(label.updatedAt?' · 展签更新于 '+date(label.updatedAt):'');panel.querySelector('.fy-pn-note').textContent=label.notes||'还没有笔记。可以记下这一版的变化。';}
    sync();timeline(panel,active);
    form.onsubmit=e=>{e.preventDefault();const title=name.value.trim().slice(0,32), description=notes.value.trim().slice(0,180);const result=setLabel(active.id,title,description);if(!result){msg.textContent='暂时保存不了。请保留当前文字，检查浏览器存储后重试。';return;}active=result;sync();msg.textContent=title||description?'展签已保存。':'已恢复为印作原名。';announce(msg.textContent);};
    exportButton.onclick=async()=>{exportButton.disabled=true;try{await exportLabel(active);announce('印作展签 PNG 已生成。');}catch{announce('未能生成展签，请稍后重试。');}finally{exportButton.disabled=false;}};
    return true;
  }
  function renderLibraryHook(mount){
    const deck=mount?.querySelector('.fy-px-deck');if(!deck||deck.dataset.printNotes)return;
    const labels=new Map(rows().filter(x=>x?.label?.title||x?.label?.notes).map(x=>['#/print/'+encodeURIComponent(x.id),x]));if(!labels.size)return;
    deck.dataset.printNotes='true';
    function annotate(){for(const a of deck.querySelectorAll('a.fy-printcard')){const row=labels.get(a.getAttribute('href'));if(row&&!a.querySelector('.fy-pn-chip'))a.append(node('small',labelOf(row).title||'有试印笔记','fy-pn-chip'));}}
    annotate();new MutationObserver(annotate).observe(deck,{childList:true});
  }
  window.PrintNotes={render,renderLibraryHook};
})();
