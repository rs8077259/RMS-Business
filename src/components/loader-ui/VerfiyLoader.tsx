
import { Dialog, DialogContent } from "../ui/dialog";
import "@/components/style/verifyLoader.css"
export default function VerifyLoader({show,displayText }:{displayText?:string,show:boolean}) {
  return (
    <Dialog open={show}>
      <DialogContent className="flex flex-col items-center justify-center w-150 h-80 p-5 text-cen" showCloseButton={false} onPointerDownOutside={e=>e.preventDefault()}>
        <span className="verifyloader"></span>
        {displayText||''}
      </DialogContent>
    </Dialog>
  )
}
