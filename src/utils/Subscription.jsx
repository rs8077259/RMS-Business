import { useEffect } from "react"
import img from "@/assets/logo.png"
import laravelApi from "@/lib/api"
import laravelAuthApi from "@/lib/authApi"
import { data } from "react-router"

export function loadRazorpay() {
  const rs = document.createElement('script')
  rs.src = 'https://checkout.razorpay.com/v1/checkout.js'
  rs.onerror = () => { alert('unable to load razorpay script please check you internet connection') }
  document.body.appendChild(rs)

  return () => {
    document.body.removeChild(rs)
  }
}
export function StartPayment(api_key,amount,currency,description,order_id,setShowText,setShow) {
  var options = {
    key: api_key,
    amount: amount,
    currency: currency,
    name: "RMS Business",
    description: description,
    image: "https://pub-567106c8227b4574a97ee91b0df54719.r2.dev/trademark/logo.png",
    order_id: order_id,
    theme: {
      color: "#C4A484",
    },
    handler: function (response) {

      const checkout = {
       razorpay_payment_id: response.razorpay_payment_id,
       razorpay_order_id: response.razorpay_order_id,
       razorpay_signature: response.razorpay_signature
       }

      setShow&&setShow(true);
      setShowText&&setShowText("verifying payment")
      laravelAuthApi.post('payment/verify', checkout).then(res => {
        if (res.data['success']) {
          setShowText("Transaction Successfull")
          laravelAuthApi.post('subscribe', { 'order_id': response.razorpay_order_id } ).then(re=>{setShowText('subscription subscribed')})
        }
      })
    }
  }
  var rzp = new Razorpay(options)
  rzp.open()
}
