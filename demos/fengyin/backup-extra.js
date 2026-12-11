(() => {
  'use strict';
  const prefix='fengyin.v1.';
  const format='fengyin-backup';
  const maxBytes=12*1024*1024,maxImage=5*1024*1024,maxPrints=150;
  const stampKeys=['layers','register','print'];
  const names={prints:'印作',favorites:'藏品收藏',stamps:'学习印记'};
  const tableKeys=Object.keys(names);
  const get=(k,fallback)=>{
    try {
      const raw=localStorage.getItem(prefix+k);
      if(raw===null)return {value:fallback};
      const value=JSON.parse(raw);
      return (k==='stamps'?object(value):Array.isArray(value))?{value}:{value:fallback,blocked:true};
    }catch{return {value:fallback,blocked:true};}
  };
  const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const allowedWorks=()=>new Set((window.Explore?.artworks||[]).map(row=>row.id));
  const validDate=x=>typeof x==='string'&&x.length<=32&&/^\d{4}-\d{2}-\d{2}T/.test(x)&&Number.isFinite(Date.parse(x));
  const slug=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9-]{0,62}$/.test(x);
  const imagePattern=/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/;
  const validDimensions=(w,h)=>w>0&&h>0&&w<=4096&&h<=4096&&w*h<=10000000;
  function imageSafe(url){
    if(typeof url!=='string'||url.length>maxImage)return false;
    const m=imagePattern.exec(url);if(!m||m[2].length%4!==0)return false;
    try {
      const s=atob(m[1]==='jpeg'?m[2]:m[2].slice(0,48));
      const n=i=>s.charCodeAt(i),be=(i,length)=>{let r=0;for(let j=0;j<length;j++)r=r*256+n(i+j);return r;};
      const le=(i,length)=>{let r=0;for(let j=length-1;j>=0;j--)r=r*256+n(i+j);return r;};
      if(m[1]==='png')return s.startsWith('\x89PNG\r\n\x1a\n')&&s.slice(12,16)==='IHDR'&&validDimensions(be(16,4),be(20,4));
      if(m[1]==='webp'){
        if(s.slice(0,4)!=='RIFF'||s.slice(8,12)!=='WEBP')return false;
        const type=s.slice(12,16);
        if(type==='VP8X')return validDimensions(le(24,3)+1,le(27,3)+1);
        if(type==='VP8L'&&n(20)===0x2f){const bits=le(21,4);return validDimensions((bits&0x3fff)+1,((bits>>>14)&0x3fff)+1);}
        if(type==='VP8 '&&n(23)===0x9d&&n(24)===1&&n(25)===0x2a)return validDimensions(le(26,2)&0x3fff,le(28,2)&0x3fff);
        return false;
      }
      if(n(0)!==0xff||n(1)!==0xd8)return false;
      for(let i=2;i<s.length-9;){
        if(n(i++)!==0xff)return false;
        while(n(i)===0xff)i++;
        const mark=n(i++),len=be(i,2);
        if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(mark))return validDimensions(be(i+5,2),be(i+3,2));
        if(mark===0xd9||mark===0xda||len<2)return false;
        i+=len;
      }
    }catch{}
    return false;
  }
  function print(x){
    if(!object(x)||!slug(x.id)||!validDate(x.date)||typeof x.title!=='string'||!x.title.trim()||!imageSafe(x.image))return null;
    const result={id:x.id,title:x.title.trim().slice(0,45),date:x.date,image:x.image,kind:x.kind==='trial'?'trial':'finished'};
    if(['fish','peony','fruit'].includes(x.design))result.design=x.design;
    if(object(x.label)&&typeof x.label.title==='string'&&typeof x.label.notes==='string'&&validDate(x.label.updatedAt)){
      result.label={title:x.label.title.slice(0,32),notes:x.label.notes.slice(0,180),updatedAt:x.label.updatedAt};
    }
    return result;
  }
  function group(raw){
    const known=allowedWorks();
    const sourcePrints=raw.prints;
    const prints=sourcePrints.map(print).filter(Boolean);
    const favorites=[...new Set(raw.favorites.filter(id=>typeof id==='string'&&known.has(id)))];
    const stamps=Object.fromEntries(stampKeys.filter(k=>Object.hasOwn(raw.stamps,k)&&validDate(raw.stamps[k])).map(k=>[k,raw.stamps[k]]));
    const removed=sourcePrints.length-prints.length+raw.favorites.length-favorites.length+Object.keys(raw.stamps).length-Object.keys(stamps).length;
    return {prints,favorites,stamps,removed};
  }
  function counts({prints,favorites,stamps}){return [prints.length,favorites.length,Object.keys(stamps).length];}
  function summary(list){return tableKeys.map((key,i)=>names[key]+' '+list[i]).join('、');}
  async function decodeImage(data){
    try {
      const img=new Image();
      img.src=data;
      await img.decode();
      return validDimensions(img.naturalWidth,img.naturalHeight);
    }catch{return false;}
  }
  async function parseFile(file){
    if(!file?.size)throw new Error('请选择一个凤印备份文件。');
    if(file.size>maxBytes)throw new Error('备份超过 12 MB，无法导入。');
    let json;
    try { json=JSON.parse(await file.text()); }catch{throw new Error('无法读取文件，请选择凤印导出的 JSON 备份。');}
    if(!object(json)||json.format!==format||json.version!==1||!Array.isArray(json.prints)||!Array.isArray(json.favorites)||!object(json.stamps))throw new Error('文件不是受支持的凤印备份。');
    if(json.prints.length>maxPrints||json.favorites.length>500||Object.keys(json.stamps).length>20)throw new Error('备份内的记录太多，未导入任何数据。');
    const data=group(json),valid=[];
    for(const entry of data.prints){if(await decodeImage(entry.image))valid.push(entry);else data.removed++;}
    data.prints=valid;
    return data;
  }
  function saveFile(data){
    const {prints,favorites,stamps}=data;
    const blob=new Blob([JSON.stringify({format,version:1,createdAt:new Date().toISOString(),prints,favorites,stamps})],{type:'application/json'});
    if(blob.size>maxBytes)return false;
    const url=URL.createObjectURL(blob);
    const anchor=document.createElement('a');
    anchor.href=url;anchor.download='凤印备份-'+new Date().toISOString().slice(0,10)+'.json';
    document.body.append(anchor);anchor.click();anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30_000);
    return true;
  }
  function readAll(){
    return {prints:get('prints',[]),favorites:get('favorites',[]),stamps:get('stamps',{})};
  }
  const dehydrate=x=>Object.fromEntries(tableKeys.map(k=>[k,x[k].value]));
  function merge(data){
    const fresh=readAll(),added=[0,0,0],failed=[0,0,0],existing=[0,0,0];
    const commit=(k,i,value)=>{
      if(fresh[k].blocked){failed[i]++;return false;}
      try { localStorage.setItem(prefix+k,JSON.stringify(value));fresh[k].value=value;added[i]++;return true; }
      catch {failed[i]++;return false;}
    };
    const occupied=new Set(fresh.prints.value.filter(x=>slug(x?.id)).map(x=>x.id));
    const known=new Map();
    const key=x=>[x.kind==='trial'?'trial':'finished',x.date,x.image].join(':');
    const knownIds=new Map();
    for(const x of fresh.prints.value)if(x&&typeof x.image==='string'){known.set(key(x),true);if(slug(x.id))knownIds.set(x.id,x.image);}
    let serial=0;
    for(const x of data.prints){
      if(knownIds.get(x.id)===x.image||known.has(key(x))){existing[0]++;continue;}
      let id=x.id;
      if(occupied.has(id)){
        do{id='restored-'+Date.now().toString(36)+'-'+(serial++).toString(36);}while(occupied.has(id));
      }
      if(commit('prints',0,[{...x,id},...fresh.prints.value])){occupied.add(id);known.set(key(x),true);knownIds.set(id,x.image);}
    }
    for(const x of data.favorites){
      if(fresh.favorites.value.includes(x)){existing[1]++;continue;}
      commit('favorites',1,[x,...fresh.favorites.value]);
    }
    for(const [k,v] of Object.entries(data.stamps)){
      if(Object.hasOwn(fresh.stamps.value,k)){existing[2]++;continue;}
      commit('stamps',2,{...fresh.stamps.value,[k]:v});
    }
    return {added,failed,existing};
  }
  function render(mount){
    const host=mount.querySelector('.cm-account-main');
    if(!host||host.querySelector('.fy-backup'))return false;
    host.insertAdjacentHTML('beforeend',`<section class="fy-backup fy-panel" aria-labelledby="fy-backup-title">
      <header class="fy-px-header"><div><div class="fy-eyebrow">MY IMPRESSIONS</div><h2 id="fy-backup-title">印匣备份</h2></div></header>
      <p class="fy-note">下载印作与个人展签、藏品收藏和学习印记。换浏览器或设备后，可把备份合并进这里。文件不含账号、密码、活动报名和工坊草稿。</p>
      <p class="fy-bu-count" data-fy-bu-count></p>
      <div class="fy-actions"><button type="button" class="fy-btn soft" data-fy-bu-export>导出备份</button><button type="button" class="fy-btn soft" data-fy-bu-import>选择备份文件</button></div>
      <input type="file" accept=".json,application/json" hidden data-fy-bu-file>
      <p class="fy-bu-status" role="status" aria-live="polite"></p>
      <div class="fy-bu-review" hidden><p data-fy-bu-review></p><div class="fy-actions"><button type="button" class="fy-btn" data-fy-bu-merge>合并到印匣</button><button type="button" class="fy-btn soft" data-fy-bu-cancel>取消</button></div></div>
    </section>`);
    const panel=host.querySelector('.fy-backup'),el=selector=>panel.querySelector(selector);
    const picker=el('[data-fy-bu-file]'),review=el('.fy-bu-review'),status=el('.fy-bu-status'),buy=el('[data-fy-bu-export]'),select=el('[data-fy-bu-import]');
    const allText=x=>x.reduce((s,n)=>s+n,0);
    const local=()=>group(dehydrate(readAll()));
    function showCounts(){const c=counts(local());el('[data-fy-bu-count]').textContent='本机已有：'+summary(c);buy.disabled=!allText(c);}
    let pending=null;
    showCounts();
    buy.onclick=()=>{
      try{
        const data=local();
        if(data.prints.length>maxPrints||!saveFile(data))throw new Error('备份太大，暂时无法导出。可在印匣逐张下载印作。');
        status.textContent='已生成备份。'+(data.removed?'无效记录已跳过。':'');
      }catch(e){status.textContent=e.message||'暂时无法导出备份。';}
    };
    select.onclick=()=>picker.click();
    picker.onchange=async()=>{
      const file=picker.files?.[0];picker.value='';if(!file)return;
      pending=null;review.hidden=true;select.disabled=true;status.textContent='正在检查备份内容…';
      try {
        const next=await parseFile(file),c=counts(next);
        if(!panel.isConnected)return;
        if(!allText(c)){status.textContent='备份里没有可合并的记录。';return;}
        pending=next;
        const reviewText='文件内可用：'+summary(c)+'。已有记录会保留。';
        el('[data-fy-bu-review]').textContent=reviewText+(next.removed?'有 '+next.removed+' 条无效或重复记录将跳过。':'');
        status.textContent='备份检查完成，请确认合并。';review.hidden=false;el('[data-fy-bu-merge]').focus();
      }catch(e){status.textContent=e.message||'检查失败，未修改本机记录。';}
      finally{select.disabled=false;}
    };
    el('[data-fy-bu-cancel]').onclick=()=>{pending=null;review.hidden=true;status.textContent='已取消。本机记录没有改动。';select.focus();};
    el('[data-fy-bu-merge]').onclick=()=>{
      if(!pending)return;
      const {added,existing,failed}=merge(pending);pending=null;review.hidden=true;showCounts();
      status.textContent='新增：'+summary(added)+'。'+(allText(existing)?'跳过 '+allText(existing)+' 条已有记录。':'')+(allText(failed)?'有 '+allText(failed)+' 条未写入：浏览器存储已满或该类记录无法读取，请保留原备份。':'');
      select.focus();
    };
    return true;
  }
  window.BackupExtra={render};
})();
