import { useUserStore } from "@/store/userStore"
import  bgimg  from "@/assets/bgImg.jpg"
export default function DashboardIndexPage() {
  const user = useUserStore(state=>state.user)
  return (
    <main className={`w-full h-full text-center flex items-center justify-center bg-cover bg-center brightness-70 contrast-110`} style={{ backgroundImage: `url(${bgimg})` }}>
      <h2 className="font-bold text-3xl text-[#F8FAFC] drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
        Hello {user?.name||"Unknown"}, how's your day going?
      </h2>
    </main>
  )
}
