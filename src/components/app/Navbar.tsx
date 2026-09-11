import logo from '@/assets/logo.png'
import type { ReactNode } from 'react'
export default function Navbar({ children }: { children?: ReactNode }) {
  return (
    <nav className={`w-full px-3 py-3  mb-4 ${children &&"flex flex-row items-center justify-around"} `}>
      <span className='flex flex-row items-center-safe max-w-80 gap-2 ml-3' ><img src={logo} className='w-10 h-10 rounded-sm' /> <h3 className='text-2xl font-bold'>RMS Business</h3></span>
      {children}
    </nav>
  )
}
