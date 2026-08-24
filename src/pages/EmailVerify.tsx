import laravelAuthApi from "@/lib/authApi";
import { useEffect } from "react";
import { useParams, useSearchParams } from "react-router";
import { toast } from "sonner";

export default function EmailVerify() {
  const params = useParams()
  const [searchParams] = useSearchParams();
  useEffect(function () {
    laravelAuthApi.get(`/email/verify/${params.id}/${params.token}?expires=${searchParams.get('expires')}&signature=${searchParams.get('signature')}`).then(response => { if(response.status === 200){toast("email verified",{description:"email verification successfull"})} })
  })
  return <>
    Your mail is being verified
  </>
}
