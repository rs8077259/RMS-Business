import laravelAuthApi from "@/lib/authApi";

export function urlB64toUnit8Array(base64String:string) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
        .replace(/-/g, '+')
        .replace(/_/g, '/');

    const rawData = window.atob(base64);
    return Uint8Array.from([...rawData].map(char => char.charCodeAt(0)));
}
export function sendSubscription(sub: PushSubscription) {
  //send sub to server
  if ('localStorage' in window) {
    if (true) {
      localStorage.setItem('pushsubscription', JSON.stringify(sub))
      const data = { 'sub': sub }
      laravelAuthApi.post('/webpush', data).then(res => console.log(res)).catch(err => console.log(err));
    }
  }

}
export default async function subscribe() {
  const notification = await Notification.requestPermission();
  let webpushPublicKey = ''
  laravelAuthApi.get('/webpush/publickey').then(res => {
    webpushPublicKey = res.data['public_key']
    const unit8array = urlB64toUnit8Array(webpushPublicKey)
    if (notification === 'granted') {
      navigator.serviceWorker.ready.then((reg) => {
        reg.pushManager
          .getSubscription()
          .then((sub) => {
            console.log("sub is", sub)
            if (!sub) {
              navigator.serviceWorker
                .getRegistration()
                .then((reg) => {
                  reg?.pushManager
                    .subscribe({
                      userVisibleOnly: true,
                      applicationServerKey:unit8array
                    })
                    .then((sub) => {
                      console.log(sub)
                      sendSubscription(sub)//sending subscription to server
                      console.timeLog('here')
                    })
                    .catch((error) => console.log(error))
                })
                .catch((error) => console.log(error))
            }
            else {
              sendSubscription(sub)//sending subscription to server

            }
          })
          .catch((error) => console.log(error))
      })
    }


  }).catch(error => {
    console.log('error in fething public key from server in webpush', error)
    throw new Error('web push public key fetch failed')
  })

}
