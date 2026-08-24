import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import franchise from "@/assets/images/franchise.png";
import resturant from "@/assets/images/restaurant.png"
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router";
export default function OnBoard() {
  return (
    <div>

      <Card className="h-screen w-full text-center">
        <CardHeader>
          <CardTitle className="text-center">Register Your Business with us!</CardTitle>
        </CardHeader>
        <CardContent className=" w-full flex items-center justify-center gap-7">

          <Button asChild variant={"ghost"} className="w-fit h-fit ">
          <Card className="h-90 w-90">
            <CardContent>
              <img src={franchise} alt="franchise"/>
            </CardContent>
              <CardFooter className="flex items-center justify-center">
                <CardTitle>Franchise</CardTitle></CardFooter>
              <CardContent className="text-[7px] text-gray-400">I am owner of franchise and want to resister my franchise</CardContent>
            </Card>
          </Button>
          <Button asChild variant={'ghost'} className="w-fit h-fit">
            <NavLink to={'/restaurant/register'}>
          <Card className="h-90 w-90 ">
            <CardContent>
              <img src={resturant} alt="restaurant"/>
            </CardContent>
              <CardFooter className="flex items-center justify-center">
                <CardTitle>restaurant</CardTitle>

              </CardFooter>
              <CardContent className="text-[7px] text-gray-400">I have a restaurant and i want to register it</CardContent>
              </Card>
            </NavLink>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
