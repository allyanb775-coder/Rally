self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'The Court Club',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'The Court Club',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',lang:'ar',dir:'rtl',data:{url:d.url||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.startsWith(self.registration.scope)&&'focus' in c){c.postMessage({open:u});return c.focus()}}return self.clients.openWindow(u)}))});
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>fetch(e.request)))}});
