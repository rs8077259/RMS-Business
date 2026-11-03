
import Navbar from "@/components/app/Navbar";
import { Outlet } from "react-router";

//import { Button } from "@/components/ui/button";
export default function AuthLayout() {

  return (
    <div className="w-full h-screen">

      <Navbar />

      <Outlet />
    </div>
  )
}
