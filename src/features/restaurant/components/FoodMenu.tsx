import Loader from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import laravelAuthApi from "@/lib/authApi";
import React, { useState } from "react";

export default function FoodMenu() {
  const [submitting, setSubmitting] = useState(false)
  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    setSubmitting(true);
    event.preventDefault()
    const formData = new FormData(event.currentTarget);
    laravelAuthApi.post(`/restaurant/${localStorage.getItem('context_id')}/foodmenu`,formData).then(
      response => {
        console.log(response.data)
      }
    ).finally(() => {
      setSubmitting(false)
    })
  }
  return (
    <div className="w-full h-full">
      <header>
        <form onSubmit={handleSubmit} id="spreadsheetform">
          <Input type="file" name="spreadsheet"/>
        </form>
        <Loader show={submitting} displayText="uploading exel" >

          <Button form="spreadsheetform" type="submit">
            upload exel
          </Button>
        </Loader>
      </header>
    </div>
  )
}
