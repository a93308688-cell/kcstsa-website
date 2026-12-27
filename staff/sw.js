/* 알림이 오면 서버에서 최신 내용을 받아 보여 준다 */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{let t='협회 업무',b='새 소식이 있습니다. 눌러서 확인해 주세요.',n=0;
  try{const c=await(await caches.open('kc')).match('key');if(c){const{api,k}=await c.json(),r=await(await fetch(api,{method:'POST',body:JSON.stringify({a:'latest',k})})).json();if(r.ok){n=r.n;t=r.title;b=r.body+(r.n>1?`\n확인 전 소식 ${r.n}건`:'')}}}catch(x){}
  if(self.navigator.setAppBadge&&n)self.navigator.setAppBadge(n).catch(()=>{});
  await self.registration.showNotification(t,{body:b,icon:'icon192.png',badge:'icon192.png',tag:'kc',renotify:true})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const w=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).find(c=>c.url.startsWith(self.registration.scope));if(w){await w.focus();w.postMessage('reload')}else await self.clients.openWindow(self.registration.scope)})())});
