
import { NavLink } from "react-router"
import type { Dispatch } from "react"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "../ui/item"
export default function BusinessCard({name,address,logosrc,id,setOpen}:{setOpen?:Dispatch<React.SetStateAction<boolean>>,id:string,name?:string|null, address?:string|null,logosrc?:string}) {
  return (


      <Item key={name} variant={'outline'} asChild role="listitem">
      <NavLink to={`/dashboard/restaurant/${id}/`} onClick={() => { if (setOpen) setOpen(false) }}>
        <ItemMedia variant={'image'}>
          {logosrc?<img
                src={logosrc}
                alt={'logo'}
                width={32}
                height={32}
                className="object-cover"
          /> : <img
              loading="lazy"
              src={`https://avatar.vercel.sh/${name}`}
              alt={'logo'}
              width={32}
              height={32}
              className="object-cover grayscale"
      />}

        </ItemMedia>
        <ItemContent>
                        <ItemTitle className="line-clamp-1 font-semibold font-serif text-[15px]">
                          {name}
                        </ItemTitle>
                        <ItemDescription>{address}</ItemDescription>
                      </ItemContent>
        </NavLink>
      </Item>


  )
}
