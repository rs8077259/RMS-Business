

self.addEventListener('install', function (){
  self.skipWaiting();
  console.log('service worker registering')
})
self.addEventListener('fetch', event => {
  console.log('event fireing')
  console.log(event.request.url)
})
self.addEventListener('push', event => {
  const message = event.data.json()
  event.waitUntil(
    self.registration.showNotification(message.title, {
      body: message.message,
      icon: message.icon,
      vibrate: [200, 100, 200, 100, 200, 100, 200],
      tag: "vibration-sample",
      /*actions: [
          { action: "reply", title: "Reply" },
          { action: "dismiss", title: "Dismiss" },
          ],*/
    })
  )
})
