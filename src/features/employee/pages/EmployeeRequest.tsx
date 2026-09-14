import { Button } from "@/components/ui/button"
import { Item, ItemHeader } from "@/components/ui/item"
import laravelAuthApi from "@/lib/authApi"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"

export default function EmployeeRequest() {
  const params = useParams<{ id: string; token: string }>()
  const navigate = useNavigate()
  const [restaurant, setrestaurant] = useState<{
    name?: string,
    trademark?: string,
  }>({ name: undefined, trademark: undefined })
  useEffect(() => {
    laravelAuthApi(`/employee/${params.id}/${params.token}`).then((response) => {
      setrestaurant(response.data)
    }).catch(error => {
      const err = error.response;
      console.log(err)
    })
  }, [])
  function send(choice: boolean) {
    laravelAuthApi.post(`/employee/${params.id}/${params.token}`, {
      accept: choice,
    }).then(()=>{navigate(`/dashboard/restaurant/${params.id}`)})
  }
  return (
    <div className="flex h-screen w-full items-center justify-center">
      {!restaurant.name ? (
        <Item variant={"outline"} className="w-100 py-50 text-center font-bold flex items-center justify-center">
          nothing to show
        </Item>
      ) : (
        <Item className="w-100" variant={"outline"}>
          <ItemHeader className="flex items-center justify-center text-2xl font-bold">
            <span className="text-gray-400">Invitation as Employee in</span>
            <span>{restaurant.name}</span>
          </ItemHeader>
          <img src={restaurant.trademark} alt="restaurent logo" />

          <Button onClick={() => send(false)} variant={"outline"}>
            Reject
          </Button>
          <Button onClick={() => send(true)}>Accept</Button>
        </Item>
      )}
    </div>
  )
}
