import { useUserStore } from "@/store/userStore";
import 'leaflet/dist/leaflet.css'
export default function Create() {
  const user = useUserStore((state)=>state.user);
  return (
    <div>
      Hello {user?.name},

    </div>
  )
}
