/* Sala offline. The deploy stamps both names: APP changes with every push, PICS only when a picture does. */
const APP='sala-app-dev',PICS='sala-pics-dev';
const SHELL=['./','manifest.webmanifest','journey.js','rooms.js','salas.js','salas2.js','salas3.js','more.js','more2.js','more3.js','sizes.js','land.js','icons/icon.svg','icons/icon-192.png','icons/apple-touch-icon.png',
 ...['figtree-latin-400','figtree-latin-500','figtree-latin-600','figtree-latin-ext-400','figtree-latin-ext-500','figtree-latin-ext-600','marcellus-latin-400','marcellus-latin-ext-400'].map(f=>`fonts/${f}-normal.woff2`)];
const SMALL=['thumbs0.json','thumbs.json','thumbs2.json','thumbs3.json','thumbs4.json'];
const LAY=[['',6],['h/',5],['n/',5],['v/',5],['b/',4],['r/',4],['o/',4],['i/',4]].flatMap(([d,n])=>[...Array(n)].map((_,i)=>`lay/${d}${i}.jpg`));
const url=p=>new URL(p,self.registration.scope).href;

self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(SHELL.map(p=>new Request(url(p),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('sala-')&&k!==APP&&k!==PICS)await caches.delete(k);await self.clients.claim()})()));

/* after the page has opened: every small picture and workshop stage, so all the rooms work without a signal */
self.addEventListener('message',e=>{if(e.data==='fill')e.waitUntil((async()=>{const c=await caches.open(PICS);for(const p of [...SMALL,...LAY])try{if(!await c.match(url(p)))await c.add(url(p))}catch{}})())});

let small=null;
/* no signal and never seen: the small version, same shape, a little soft */
async function soft(name){
  if(!small){const c=await caches.open(PICS),m=new Map();for(const f of SMALL){const r=await c.match(url(f));if(r)for(const [k,v] of await r.json())m.set(k,v)}if(m.size)small=m}
  const v=small?.get(name);if(!v)return null;
  const [h,b]=v.split(','),s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);
  return new Response(a,{headers:{'Content-Type':h.slice(5).split(';')[0]}})
}
async function picture(e,name){
  const c=await caches.open(PICS),hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;
  const net=fetch(e.request).then(async r=>{if(r.status===200)await c.put(e.request,r.clone()).catch(()=>{});return r});
  if(!name)return net;
  e.waitUntil(net.catch(()=>{}));
  let t;const late=new Promise(r=>t=setTimeout(r,8000));
  const got=await Promise.race([net.catch(()=>null),late]);clearTimeout(t);
  return got?.ok?got:await soft(name)||net
}
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  const p=u.pathname.slice(new URL(self.registration.scope).pathname.length);
  if(r.mode==='navigate'&&(p===''||p==='index.html'))return e.respondWith(caches.open(APP).then(c=>c.match(url('./'))).then(h=>h||fetch(r)));
  const im=p.match(/^img\/(\w+)\.jpg$/);
  if(im||p.startsWith('lay/')||SMALL.includes(p))return e.respondWith(picture(e,im&&im[1]));
  e.respondWith(caches.open(APP).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)))
});
