import Navbar from "@/components/app/Navbar";
import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <div className="w-full h-screen">
      <Navbar />
      <Outlet/>
    </div>
  )
}
