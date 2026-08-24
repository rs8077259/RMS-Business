import Login from "@/features/auth/components/Login";
import { useUserStore } from "@/store/userStore";
import { redirect} from "react-router";
export default function UserLoginPage() {
  const user = useUserStore(state => state.user)

  if (user) {
   redirect('/dashboard/create')
  }
  return (
    <>
      <Login/>
    </>
  )
}
