import Pricing from "@/components/shadcn-space/radix/blocks/pricing-02/pricing";
import  { loadRazorpay } from "@/utils/Subscription"
import { useEffect } from "react";

export default function TestPayment() {
  useEffect(function () {
    return loadRazorpay()
  },[])

  return <Pricing/>

}
