const CACHE='fengyin-app-e06a3941b37f';
const assets=["./app.css","./app.js","./app.webmanifest","./backup-extra.css","./backup-extra.js","./collection-extra.css","./collection-extra.js","./community.css","./community.js","./curation-extra.css","./curation-extra.js","./exhibition-paths.css","./exhibition-paths.js","./exhibition-reprise.css","./explore.css","./explore.js","./field-media-data.js","./field-media.css","./field-media.js","./home-extra.css","./home-extra.js","./icons/icon-192.png","./icons/icon-512.png","./images/archive.jpg","./images/auspice.jpg","./images/busy.jpg","./images/butterfly.jpg","./images/children.jpg","./images/family.jpg","./images/fish.jpg","./images/flowers.jpg","./images/general.jpg","./images/hero.jpg","./images/life.jpg","./images/liuhai.jpg","./images/longevity.jpg","./images/master.jpg","./images/officials.jpg","./images/portrait.jpg","./images/rubbing.jpg","./images/seasons.jpg","./images/story.jpg","./images/studio.jpg","./images/themes.jpg","./images/tradition.jpg","./images/vase.jpg","./index.html","./lab-compare.css","./lab-compare.js","./learning-track.css","./learning-track.js","./legacy-game.css","./legacy-game.js","./media/craft-story.mp4","./media/introduction.webm","./personal-extra.css","./personal-extra.js","./practice-extra.css","./practice-extra.js","./print-notes.css","./print-notes.js","./research-extra.css","./research-extra.js","./tool-scene.css","./tool-scene.js","./topics.css","./topics.js","./workshop.css","./workshop.js"];
self.addEventListener('install', event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(assets.map(path=>new Request(path,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate', event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key!==CACHE && key.startsWith('fengyin-app-'))await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request, url=new URL(req.url), scope=self.registration.scope;
 if(req.method!=='GET'||!url.href.startsWith(scope))return;
 const rel='./'+url.href.slice(scope.length).split('?')[0];
 const navigation=req.mode==='navigate' && ['./','./index.html'].includes(rel);
 if(!navigation&&!assets.includes(rel))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE), cached=await cache.match(navigation?'./index.html':rel);
  if(!cached)return fetch(req);
  const range=req.headers.get('Range');
  if(!range)return cached;
  const bytes=await cached.arrayBuffer(), pair=/^bytes=(\d*)-(\d*)$/.exec(range);
  const fail=()=>new Response(null,{status:416,headers:{'Content-Range':`bytes */${bytes.byteLength}`}});
  if(!pair||(!pair[1]&&!pair[2]))return fail();
  const start=pair[1]?Number(pair[1]):Math.max(0,bytes.byteLength-Number(pair[2]));
  const end=pair[1]&&pair[2]?Math.min(Number(pair[2]),bytes.byteLength-1):bytes.byteLength-1;
  if(start>end||start>=bytes.byteLength)return fail();
  return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':cached.headers.get('Content-Type')||'application/octet-stream','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${bytes.byteLength}`,'Content-Length':String(end-start+1)}});
 })());
});
