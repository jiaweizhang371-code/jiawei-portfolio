(() => {
'use strict';
const api=()=>window.FY;
const esc=s=>api().escape(s);
const route=(slug,label,klass='fy-btn soft')=>`<a class="${klass}" href="#/${slug}">${label}</a>`;
const storageKey='fengyin.v2.community';
const read=()=>{try{const raw=JSON.parse(localStorage.getItem(storageKey));if(raw&&Array.isArray(raw.users)&&Array.isArray(raw.custom)&&Array.isArray(raw.bookings))return raw;}catch{}return {users:[],custom:[],bookings:[],session:null};};
const write=s=>{try{localStorage.setItem(storageKey,JSON.stringify(s));return true;}catch{api().notify('本机存储不可用，修改未保存。');return false;}};
const media={rubbing:['木版年画拓印展示','陕西省非物质文化遗产保护中心'],studio:['邰立平刻版','陕西省非物质文化遗产保护中心'],archive:['邰立平绘画','陕西省非物质文化遗产保护中心'],auspice:['《吉庆有余》· 邰立平','岭南美术馆'],general:['《老将军》· 邰立平','岭南美术馆'],flowers:['《倩女寻梅 佳人爱菊》· 邰立平','岭南美术馆']};
const catNames={workshop:'线下体验',talk:'线上分享',tour:'展厅导览'};
const seeds=[
 {id:'printing-open',kind:'workshop',title:'从梨木到印张',place:'凤印教室（模拟场地）',when:'2027-01-09T14:00',capacity:18,image:'rubbing',desc:'以一张年画为线索，观察版面与印迹的关系，并在纸上体验对版和逐色叠印。无需刻印基础。'},
 {id:'lines-and-colors',kind:'talk',title:'线版 · 色版 · 年画',place:'凤印线上展厅（模拟场地）',when:'2027-01-16T19:30',capacity:60,image:'studio',desc:'通过工艺图文和试印对照，认识凸版印制、分版套色与纸张定位。适合想从成品读懂工序的观众。'},
 {id:'year-picture-guide',kind:'tour',title:'年画里的吉祥意象',place:'凤印展厅（模拟场地）',when:'2027-01-23T10:30',capacity:24,image:'auspice',desc:'从鱼、花鸟和门画入手，对照不同作品中反复出现的题材，了解画面为什么这样安排。'}
];
const me=s=>s.users.find(u=>u.id===s.session);
const all=s=>[...seeds,...s.custom];
const get=(s,id)=>all(s).find(e=>e.id===id);
const mine=(s,u)=>s.custom.filter(e=>e.owner===u?.id);
const marks=(s,e)=>s.bookings.filter(b=>b.event===e.id);
const isPast=e=>Date.parse(e.when+'+08:00')<Date.now();
const status=(s,e)=>e.cancelled?'已取消':isPast(e)?'已结束':marks(s,e).length>=e.capacity?'已满额':'开放报名';
const address=e=>`${esc(e.place)} · ${esc(catNames[e.kind]||'活动')}`;
const fmt=value=>{const m=/^(\d{4})-(\d\d)-(\d\d)T(\d\d:\d\d)$/.exec(value);return m?`${m[1]}年${+m[2]}月${+m[3]}日 ${m[4]}（北京时间）`:'待定';};
const cover=e=>{const id=Object.hasOwn(media,e.image)?e.image:'rubbing';return `<img src="images/${id}.jpg" alt="${esc(media[id][0])}" loading="lazy" decoding="async">`;};
const credit=e=>{const id=Object.hasOwn(media,e.image)?e.image:'rubbing';return media[id].map(esc).join(' · ');};
const section=(k,title,body,cls='')=>`<section class="fy-page cm-page ${cls}"><div class="cm-pagehead"><span class="fy-eyebrow">${k}</span><h1>${title}</h1></div>${body}</section>`;
const demo='<p class="cm-demo fy-note">本机演示 · 账户、报名及活动修改只在当前浏览器保存。示例活动不提供真实名额，请使用演示用户名和密码。</p>';
const problem=(m,html)=>{m.innerHTML=section('FENGYIN / 凤印','找不到这项内容',`<div class="fy-blank">${html}</div>`);};
const id=()=>crypto.randomUUID?.()||[...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');
const utf8=new TextEncoder();
async function verifyKey(password,salt){
 if(!crypto.subtle)throw Error('CRYPTO_UNAVAILABLE');
 const key=await crypto.subtle.importKey('raw',utf8.encode(password),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:150000,salt:utf8.encode(salt)},key,256);
 return [...new Uint8Array(bits)].map(n=>n.toString(16).padStart(2,'0')).join('');
}
function returnTo(){const raw=new URLSearchParams(location.hash.split('?')[1]||'').get('next')||'';return /^(?:account(?:\/bookings)?|organizer(?:\/[a-z\d-]+)?|event\/[a-z0-9-]+)$/i.test(raw)?raw:'account';}
const authHref=(mode,next)=>`${mode}${next?'?next='+encodeURIComponent(next):''}`;
function gate(m,title,next){m.innerHTML=section('FENGYIN / 访客','登录后继续',`<div class="cm-card fy-panel"><p>${title}</p><div class="fy-actions">${route(authHref('login',next),'去登录','fy-btn')}${route(authHref('register',next),'创建演示账户')}</div></div>${demo}`);}
function auth(m,create){
 const s=read(),returnPath=returnTo();
 if(me(s)){m.innerHTML=section('FENGYIN / 访客','已登录',`<div class="cm-card fy-panel"><p>当前账户：${esc(me(s).name)}</p>${route(returnPath,'继续','fy-btn')}</div>`);return;}
 m.innerHTML=`<section class="cm-auth"><figure class="cm-auth-art"><div class="cm-auth-art-inner"><div class="fy-eyebrow">FENGYIN COLLECTION / 01</div><img src="images/general.jpg" alt="邰立平木版年画《老将军》局部"><figcaption>《老将军》 · 邰立平 / 岭南美术馆</figcaption></div></figure><article class="cm-auth-panel cm-card"><div class="fy-eyebrow">FENGYIN / 会员</div><h1>${create?'创建凤印账户':'回到凤印'}</h1><p>${create?'为收藏与活动体验建立一个本机演示账户。':'登录后继续管理你的活动与报名。'}</p><form id="cm-auth-form" class="cm-form"><label>${create?'设置用户名':'用户名'}<input name="handle" autocomplete="username" placeholder="3–24 位字母、数字或下划线" maxlength="24" required></label>${create?'<label>显示昵称<input name="name" maxlength="24" autocomplete="nickname" required></label>':''}<label>${create?'设置密码':'密码'}<input name="password" type="password" minlength="8" maxlength="128" autocomplete="${create?'new-password':'current-password'}" required></label>${create?'<label>确认密码<input name="confirmation" type="password" minlength="8" maxlength="128" autocomplete="new-password" required></label>':''}<p class="cm-form-error" role="alert" hidden></p><button class="fy-btn" type="submit">${create?'注册并登录':'登录'}</button></form><p>${route(authHref(create?'login':'register',returnPath),create?'已有本机账户？去登录':'没有本机账户？去注册','fy-textlink')}</p>${demo}</article></section>`;
 const f=m.querySelector('form'),error=f.querySelector('.cm-form-error'),button=f.querySelector('button');
 f.onsubmit=async ev=>{
  ev.preventDefault();
  const data=new FormData(f),handle=String(data.get('handle')).trim().toLowerCase(),pass=String(data.get('password')),name=String(data.get('name')||'').trim();
  const fail=text=>{error.textContent=text;error.hidden=false;};
  error.hidden=true;
  if(!/^[a-z0-9_]{3,24}$/.test(handle))return fail('请输入 3–24 位字母、数字或下划线。');
  if(pass.length<8||pass.length>128)return fail('密码长度须为 8–128 位。');
  if(create&&(name.length<1||name.length>24))return fail('请输入 1–24 个字符作为昵称。');
  if(create&&pass!==String(data.get('confirmation')))return fail('两次密码不一致。');
  const u=read().users.find(user=>user.handle===handle);
  if(create&&u)return fail('该用户名已注册，请直接登录。');
  if(!create&&!u)return fail('用户名或密码不正确。');
  button.disabled=true;
  try{
   const salt=create?id():u.salt,key=await verifyKey(pass,salt);
   if(!f.isConnected)return;
   const data=read();
   if(create){if(data.users.some(user=>user.handle===handle))return fail('该用户名已注册，请登录。');const uid=id();data.users.push({id:uid,handle,name,salt,key});data.session=uid;}
   else{if(key!==u.key)return fail('用户名或密码不正确。');data.session=u.id;}
   if(!write(data))return;
   api().notify(create?'本机账户已创建':'已登录');api().go(returnPath);
  }catch{fail('目前无法验证本机账户。请使用新版浏览器打开 HTTPS 链接或解压后的页面。');}
  finally{button.disabled=false;}
 };
}
function card(s,e,{row=false}={}){
 const remaining=Math.max(0,e.capacity-marks(s,e).length);
 return `<a class="cm-event-card cm-card${row?' cm-event-row':''}" href="#/event/${esc(e.id)}">${cover(e)}<div class="cm-event-copy"><span class="cm-event-tag">${esc(catNames[e.kind]||'活动')}</span><h3>${esc(e.title)}</h3><p>${fmt(e.when)}</p><p>${address(e)}</p><span class="cm-event-status">${esc(status(s,e))} · ${status(s,e)==='开放报名'?`余 ${remaining} 席`:`限 ${e.capacity} 人`}</span></div></a>`;
}
function homeCards(){const s=read();return all(s).filter(e=>!e.cancelled&&!isPast(e)).sort((a,b)=>a.when.localeCompare(b.when)).slice(0,2).map(e=>card(s,e,{row:true})).join('')||'<p class="fy-note">暂时没有近期活动，欢迎查看活动日历。</p>';}
function eventList(m){const s=read();const sorted=all(s).sort((a,b)=>Number(a.cancelled||isPast(a))-Number(b.cancelled||isPast(b))||a.when.localeCompare(b.when));m.innerHTML=section('PROGRAMMES / 活动','展览与工作坊',`<div class="cm-section-intro"><p>从赏画到试印，选择一种方式认识凤翔木版年画。</p>${route('organizer','组织活动')}</div><div class="cm-event-grid">${sorted.map(e=>card(s,e)).join('')}</div>${demo}`,'cm-events');}
function eventDetail(m,slug){
 const s=read(),e=get(s,slug),u=me(s);
 if(!e)return problem(m,`${route('events','返回活动','fy-btn')}`);
 const hit=!!s.bookings.find(b=>b.user===u?.id&&b.event===e.id),st=status(s,e),participants=marks(s,e).length;
 m.innerHTML=section('PROGRAMMES / 活动详情',esc(e.title),`<div class="cm-event-detail"><figure class="cm-cover cm-card">${cover(e)}<figcaption>${credit(e)}</figcaption></figure><aside class="cm-card cm-event-info"><span class="cm-event-tag">${esc(st)}</span><dl><dt>日期</dt><dd>${fmt(e.when)}</dd><dt>地点</dt><dd>${address(e)}</dd><dt>人数</dt><dd>${participants} / ${e.capacity} 人</dd></dl><p>${hit?(e.cancelled?'原报名已失效，活动已取消。':'你已为本次活动报名。'):'本活动用于毕业设计演示。'}</p><div class="fy-actions">${hit&&!e.cancelled&&!isPast(e)?'<button class="fy-btn soft" type="button" id="cm-book-cancel">取消报名</button>':!hit&&st==='开放报名'?(u?'<button class="fy-btn" type="button" id="cm-book">确认报名</button>':route(authHref('login','event/'+e.id),'登录后报名','fy-btn')):''}${u&&e.owner===u.id?route('organizer/'+e.id,'管理活动'):route('events','返回活动','fy-textlink')}</div><p class="cm-form-error" role="alert" hidden></p></aside></div><div class="cm-card fy-panel cm-detail-text"><h2>活动介绍</h2><p>${esc(e.desc)}</p></div>${demo}`,'cm-events');
 const failure=text=>{const err=m.querySelector('.cm-form-error');err.textContent=text;err.hidden=false;};
 const act=(cancel)=>{
   const d=read(),ev=get(d,slug),member=me(d);
   if(!member||!ev||ev.cancelled||isPast(ev))return failure('活动已关闭，无法修改报名。');
   const match=b=>b.user===member.id&&b.event===ev.id;
   if(cancel)d.bookings=d.bookings.filter(b=>!match(b));
   else if(d.bookings.some(match))return failure('你已经报名。');
   else if(marks(d,ev).length>=ev.capacity)return failure('全部名额已用完。');
   else d.bookings.push({user:member.id,event:ev.id,at:new Date().toISOString()});
   if(write(d)){api().notify(cancel?'已取消本次报名':'报名成功 · 本机记录');eventDetail(m,slug);m.querySelector('.cm-event-info .fy-actions :is(button,a)')?.focus();}
 };
 m.querySelector('#cm-book')?.addEventListener('click',()=>act(false));m.querySelector('#cm-book-cancel')?.addEventListener('click',()=>act(true));
 window.PersonalExtra?.renderEvents(m,['event',slug]);
}
const personalNav=active=>`<nav class="cm-account-nav cm-card" aria-label="个人中心"><a href="#/account"${active==='account'?' aria-current="page"':''}>个人资料</a><a href="#/library">我的印作</a><a href="#/library/favorites">收藏的年画</a><a href="#/account/bookings"${active==='bookings'?' aria-current="page"':''}>我的报名</a><a href="#/organizer">组织活动</a></nav>`;
function account(m,part){
 const s=read(),u=me(s),showBookings=part==='bookings';
 const links=`<div class="cm-account-links"><a class="cm-card" href="#/library"><strong>我的印作</strong><small>查看并导出套印作品 ↗</small></a><a class="cm-card" href="#/library/favorites"><strong>收藏的年画</strong><small>回看展厅里的喜欢 ↗</small></a><a class="cm-card" href="#/account/bookings"><strong>我的报名</strong><small>${u?`${s.bookings.filter(b=>b.user===u.id).length} 条记录`:'登录后查看'} ↗</small></a></div>`;
 const body=u?(showBookings?(()=>{
  const rows=s.bookings.filter(b=>b.user===u.id).map(b=>get(s,b.event)).filter(Boolean);
  return `<h2>我的报名</h2>${rows.length?`<div class="cm-event-grid cm-booking-grid">${rows.map(e=>card(s,e)).join('')}</div>`:`<div class="fy-blank"><p>当前账户还没有活动报名。</p>${route('events','查看活动','fy-btn')}</div>`}`;
 })():`<div class="cm-card cm-account-profile"><div class="cm-member-header"><span class="cm-member-seal" aria-hidden="true">印</span><div><h2>${esc(u.name)}</h2><p>@${esc(u.handle)} · 本机演示账户</p></div></div><form id="cm-profile-form" class="cm-form"><label>显示昵称<input name="name" maxlength="24" required value="${esc(u.name)}" autocomplete="nickname"></label><div class="fy-actions"><button class="fy-btn" type="submit">保存资料</button><button class="fy-btn soft" id="cm-logout" type="button">退出登录</button></div></form></div>${links}`):`<div class="cm-card cm-account-profile"><div class="cm-member-header"><span class="cm-member-seal" aria-hidden="true">印</span><div><h2>访客</h2><p>${showBookings?'登录之后查看报名。':'登录后可以报名或组织活动。印作和收藏可继续在本机查看。'}</p></div></div><div class="fy-actions">${route(authHref('login',showBookings?'account/bookings':''),'去登录','fy-btn')}${route(authHref('register',showBookings?'account/bookings':''),'注册演示账户')}</div></div>${links}`;
 m.innerHTML=section('MY FENGYIN / 个人中心',showBookings?'我的报名':'我的凤印',`<div class="cm-account-layout">${personalNav(showBookings?'bookings':'account')}<div class="cm-account-main">${body}</div></div>${demo}`,'cm-account');
 const f=m.querySelector('#cm-profile-form');
 if(f)f.onsubmit=ev=>{ev.preventDefault();const d=read(),member=me(d),name=String(new FormData(f).get('name')).trim();if(!member)return account(m,part);if(!name||name.length>24){api().notify('昵称需为 1–24 个字符。');return;}member.name=name;if(write(d)){api().notify('昵称已更新');account(m,part);m.querySelector('[name=name]')?.focus();}};
 m.querySelector('#cm-logout')?.addEventListener('click',()=>{const d=read();d.session=null;if(write(d)){api().notify('已退出登录');api().go('account');}});
 if(!showBookings){window.PersonalExtra?.renderAccount(m);m.querySelector('.cm-account-main')?.insertAdjacentHTML('beforeend',`<div class="fy-actions fy-extension-links">${route('learning','我的研习手册')}${route('curation','自建藏品专题')}${route('materials?saved=1','我的资料收藏')}</div>`);window.BackupExtra?.render(m);}
}
function organizers(m,part){
 const s=read(),u=me(s);
 if(!u)return gate(m,'登录后即可创建示例活动、维护参与人数和查看本机报名名单。',part?'organizer/'+part:'organizer');
 if(part){
  const entry=part==='new'?null:mine(s,u).find(e=>e.id===part);
  if(part!=='new'&&!entry)return problem(m,`${route('organizer','返回活动管理','fy-btn')}`);
  return eventForm(m,s,entry);
 }
 const items=mine(s,u),live=items.filter(e=>!e.cancelled&&!isPast(e)),count=live.reduce((n,e)=>n+marks(s,e).length,0);
 m.innerHTML=section('ORGANIZER / 活动后台','活动管理',`<div class="cm-section-intro"><p>发布活动、调整人数与时间，核对本机报名记录。</p>${route('organizer/new','创建活动','fy-btn')}</div><div class="cm-metrics"><div class="cm-card"><span>我的活动</span><strong>${items.length}</strong></div><div class="cm-card"><span>未结束活动</span><strong>${live.length}</strong></div><div class="cm-card"><span>进行中报名</span><strong>${count}</strong></div></div><div class="cm-card cm-data">${items.length?`<table><thead><tr><th scope="col">活动</th><th scope="col">状态</th><th scope="col">报名人数</th><th scope="col">操作</th></tr></thead><tbody>${items.map(e=>`<tr><th scope="row"><a href="#/event/${esc(e.id)}">${esc(e.title)}</a><small>${fmt(e.when)}</small></th><td>${esc(status(s,e))}</td><td>${marks(s,e).length} / ${e.capacity}</td><td><a class="fy-textlink" href="#/organizer/${esc(e.id)}">管理</a></td></tr>`).join('')}</tbody></table>`:'<div class="cm-empty"><strong>还没有由你组织的活动。</strong><p>创建第一项活动后，可以切换到另一个本机账户测试报名。</p></div>'}</div>${demo}`);
}
function eventForm(m,s,e){
 const active=!!e&&!e.cancelled, count=e?marks(s,e).length:0;
 const value=(k,f='')=>esc(e?.[k]??f);
 const records=e?marks(s,e).map(b=>({b,u:s.users.find(u=>u.id===b.user)})):[];
 const participantRows=records.map(({u,b})=>`<tr><th scope="row">${esc(u?.name||'本机账户')}</th><td>${esc(new Date(b.at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false}))}</td></tr>`).join('');
 m.innerHTML=section('ORGANIZER / 活动管理',e?'编辑活动':'创建活动',`<div class="cm-card cm-event-form-card"><form id="cm-event-form" class="cm-form"><fieldset${e?.cancelled?' disabled':''}><legend class="cm-visually-hidden">活动基本信息</legend><label>活动名称<input name="title" required maxlength="45" value="${value('title')}"></label><div class="cm-fields"><label>活动类型<select name="kind">${Object.entries(catNames).map(([k,label])=>`<option value="${k}"${e?.kind===k?' selected':''}>${label}</option>`).join('')}</select></label><label>名额<input name="capacity" type="number" min="${Math.max(1,count)}" max="500" step="1" value="${value('capacity',18)}" required></label></div><label>活动日期与时间（北京时间）<input name="when" type="datetime-local" required value="${value('when')}"></label><label>地点<input name="place" required maxlength="60" value="${value('place')}"></label><label>封面<select name="image">${Object.keys(media).map(k=>`<option value="${k}"${e?.image===k?' selected':''}>${esc(media[k][0])}</option>`).join('')}</select></label><label>活动介绍<textarea name="desc" required maxlength="420" rows="4">${value('desc')}</textarea></label></fieldset><p class="cm-form-error" role="alert" hidden></p><div class="fy-actions">${e?.cancelled?'<span class="cm-event-tag">活动已取消</span>':`<button class="fy-btn" type="submit">${e?'保存修改':'发布本机活动'}</button>`}${active?'<button class="fy-btn soft" type="button" id="cm-event-cancel">取消活动</button>':''}${route('organizer','返回活动管理','fy-textlink')}</div><div class="cm-event-confirm" hidden><p>确定取消活动？该活动将关闭，已报名用户会看到取消状态。</p><div class="fy-actions"><button id="cm-event-cancel-ok" class="fy-btn" type="button">确定取消活动</button><button id="cm-event-keep" class="fy-btn soft" type="button">保留活动</button></div></div></form></div>${e?`<div class="cm-card cm-data"><div class="cm-data-title"><h2>报名名单</h2><p>${count} 人 · 当前浏览器的示例报名</p></div>${count?`<table><thead><tr><th scope="col">昵称</th><th scope="col">报名时间（北京时间）</th></tr></thead><tbody>${participantRows}</tbody></table>`:'<p class="cm-empty">还没有报名。</p>'}</div>`:''}${demo}`);
 const f=m.querySelector('form');
 const fail=text=>{const err=f.querySelector('.cm-form-error');err.textContent=text;err.hidden=false;};
 f.onsubmit=ev=>{
  ev.preventDefault();const d=read(),u=me(d),data=new FormData(f),target=e?mine(d,u).find(x=>x.id===e.id):null;
  if(!u||(e&&(!target||target.cancelled)))return fail('当前活动无法编辑。');
  const str=k=>String(data.get(k)||'').trim();
  const fields={title:str('title'),kind:str('kind'),place:str('place'),when:str('when'),capacity:Number(data.get('capacity')),image:str('image'),desc:str('desc')};
  if(!fields.title||fields.title.length>45||!fields.place||fields.place.length>60||!fields.desc||fields.desc.length>420||!Object.hasOwn(catNames,fields.kind)||!Object.hasOwn(media,fields.image))return fail('请填写有效的名称、地点、活动简介及类别。');
  if(!Number.isInteger(fields.capacity)||fields.capacity<Math.max(1,target?marks(d,target).length:0)||fields.capacity>500)return fail('名额需为 1–500 人，且不可低于已报名人数。');
  if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(fields.when)||!Number.isFinite(Date.parse(fields.when+'+08:00'))||isPast(fields)&&(!target||fields.when!==target.when))return fail('请输入有效的未来日期与时间。');
  const eventId=target?.id||'event-'+id();
  if(target)Object.assign(target,fields);else d.custom.push({id:eventId,owner:u.id,...fields,cancelled:false});
  if(write(d)){api().notify(target?'活动已更新':'已发布本机活动');api().go('organizer');}
 };
 const cancel=m.querySelector('#cm-event-cancel'),ask=m.querySelector('.cm-event-confirm');
 cancel?.addEventListener('click',()=>{ask.hidden=false;m.querySelector('#cm-event-keep').focus();});
 m.querySelector('#cm-event-keep')?.addEventListener('click',()=>{ask.hidden=true;cancel?.focus();});
 m.querySelector('#cm-event-cancel-ok')?.addEventListener('click',()=>{const d=read(),u=me(d),v=u&&mine(d,u).find(x=>x.id===e?.id);if(!v||v.cancelled)return fail('此活动已关闭。');v.cancelled=true;if(write(d)){api().notify('活动已取消');api().go('organizer');}});
}
window.Community={homeCards,render(parts,m){const [root='',sub]=parts;switch(root.split('?')[0]){
 case 'login':auth(m,false);return true;
 case 'register':auth(m,true);return true;
 case 'account':account(m,sub);return true;
 case 'events':eventList(m);return true;
 case 'event':eventDetail(m,sub);return true;
 case 'organizer':organizers(m,sub);return true;
 default:return false;
}}};
})();
