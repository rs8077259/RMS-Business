import type { ReactNode } from "react";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import "@/components/style/loader.css"
export default function Loader({ children,show,displayText }:{children:ReactNode,displayText?:string,show:boolean}) {
  return (
    <Dialog open={show}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="flex flex-col items-center justify-center w-fit h-fit p-5 text-cen" showCloseButton={false} onPointerDownOutside={e=>e.preventDefault()}>
        <span className="loader"></span>
        {displayText||''}
      </DialogContent>
    </Dialog>
  )
}
