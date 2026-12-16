import { CardTitle } from "@/components/ui/card";
import type { ReactNode } from "react";

export default function Page({title,children}:{title:string,children:ReactNode}) {
  return (
  <div className="h-full w-full p-4">
    <header className="">
      <CardTitle className="mt-4 ml-5 text-2xl font-semibold">
        {title}
        </CardTitle>
      </header>
      <main>
      {children}
      </main>
  </div>
  )
}
