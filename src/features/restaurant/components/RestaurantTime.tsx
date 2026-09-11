import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Toggle } from "@/components/ui/toggle";
import { Plus } from "lucide-react";
import { useState } from "react";
import Loader from "@/components/loader-ui/Loader";
import laravelAuthApi from "@/lib/authApi";
import { toast } from "sonner";
import type { AxiosError } from "axios";
import { useNavigate, useParams} from "react-router";

type Timing = {
  'open': string,
  'close':string
}

type WeekTime = {
  'su':Timing,
  'mo':Timing,
  'tu':Timing,
  'we':Timing,
  'th':Timing,
  'fr':Timing,
  'sa':Timing
}



export default function RestaurantTiming() {
  const params = useParams<{ id: string }>()

  const [weekTime, setWeekTime] = useState<WeekTime>({
    'mo': { 'open': '', 'close': '' },
    'tu':{ 'open': '', 'close': '' },
    'we': { 'open': '', 'close': '' },
    'th': { 'open': '', 'close': '' },
    'fr': { 'open': '', 'close': '' },
    'sa': { 'open': '', 'close': '' },
    'su': { 'open': '', 'close': '' },
  })
  const [opentime, setOpenTime] = useState('')
  const [closetime,setCloseTime] = useState('')
  const [days, setDays] = useState<string[]>([])
  const [dialogopen, setDialogopen] = useState<boolean>(false)
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate()
  function sideEffect(value: string) {
    if (days.includes(value)) {
      setDays(prev => prev.filter(x => x !== value))

    }
    else {
      setDays(prev =>[...prev,value])
    }
  }
  function send() {
    setSubmitting(true)
    const url = `restaurant/${params.id}/timing`
    laravelAuthApi.post(url, weekTime).then(
      response => {
        if (response.status === 200) {
          setSubmitting(false)
          toast('successfully updated your restarant timing')
          navigate(`/dashboard/restaurant/${params.id}/`)
        }
      }
    ).catch(
      (error:AxiosError) => {
        if (error.status === 400) {
          console.log('error occured')
        }
      }
    ).finally(()=>setSubmitting(false))
  }

  return (
    <Card className="flex-0.5 sm:min-w-full sm:m-3 m-20 bg-background ring-0 ">

      <CardHeader>
        <CardTitle className="font-bold text-3xl">Restaurant Timing</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableCaption>
            Timing of your restaurant
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Weekday</TableHead>
              <TableHead>Open's At</TableHead>
              <TableHead>Close At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Monday</TableCell>
              <TableCell>{weekTime.mo['open']||<span className="text-red-600">closed</span>}</TableCell>
              <TableCell>{weekTime.mo['close']||<span className="text-red-600">closed</span>}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Tuesday</TableCell>
              <TableCell>{weekTime.tu['open']||<span className="text-red-600">closed</span>}</TableCell>
              <TableCell>{weekTime.tu['close']||<span className="text-red-600">closed</span>}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Wednesday</TableCell>
              <TableCell>{weekTime.we['open']||<span className="text-red-600">closed</span>}</TableCell>
              <TableCell>{weekTime.we['close']||<span className="text-red-600">closed</span>}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Thursday</TableCell>
              <TableCell>{weekTime.th['open']||<span className="text-red-600">closed</span>}</TableCell>
              <TableCell>{weekTime.th['close']||<span className="text-red-600">closed</span>}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Friday</TableCell>
              <TableCell>{weekTime.fr['open']||<span className="text-red-600">closed</span>}</TableCell>
              <TableCell>{weekTime.fr['close']||<span className="text-red-600">closed</span>}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Saturday</TableCell>
              <TableCell>{weekTime.sa['open']||<span className="text-red-600">closed</span>}</TableCell>
              <TableCell>{weekTime.sa['close']||<span className="text-red-600">closed</span>}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Sunday</TableCell>
              <TableCell>{weekTime.su['open']||<span className="text-red-600">closed</span>}</TableCell>
              <TableCell>{weekTime.su['close']||<span className="text-red-600">closed</span>}</TableCell>
            </TableRow>
          </TableBody>
        </Table>

      </CardContent>
      <CardFooter className="flex flex-row itemitems-center justify-end-safe gap-1">
        <Dialog open={dialogopen} onOpenChange={newOpen => {
          setDialogopen(newOpen)
          if (!dialogopen) {
            setOpenTime('');
            setCloseTime('')
            setDays([])
          }
        }} >
          <DialogTrigger asChild><Button variant='outline'>Add Time <Plus /></Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Select Time</DialogTitle></DialogHeader>
            <Field>
              <Input type="time" onChange={event => setOpenTime(event.target.value)} />
              <Input type="time" onChange={event => setCloseTime(event.target.value)} />
              <div className="flex flex-wrap flex-row justify-around items-center">
                <Toggle onClick={()=>sideEffect('mo')}>Mo</Toggle>
                <Toggle onClick={()=>sideEffect('tu')}>Tu</Toggle>
                <Toggle onClick={()=>sideEffect('we')}>We</Toggle>
                <Toggle onClick={()=>sideEffect('th')}>Th</Toggle>
                <Toggle onClick={()=>sideEffect('fr')}>Fr</Toggle>
                <Toggle onClick={()=>sideEffect('sa')}>Sa</Toggle>
                <Toggle onClick={()=>sideEffect('su')}>Su</Toggle>
              </div>


            </Field>
            <DialogFooter>
              <DialogClose asChild><Button variant='outline'>cancel</Button></DialogClose>
              <Button  onClick={function () {
                if (days) {
                  let day:string
                  setWeekTime((prev) => {
                    const nwd:Record<string,{'open':string,'close':string}> = {}
                    for (day of days) {
                      nwd[day]= { open: opentime, close: closetime }
                    }
                    setDialogopen(false)
                    return ({ ...prev, ...nwd})
                  })

                }
              }}>set time</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Loader displayText="updating time..." show={submitting}><Button onClick={send}>send updated timing</Button></Loader>
      </CardFooter>

  </Card>)
}
