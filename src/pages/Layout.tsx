import Navbar from "@/components/app/Navbar";
import { CheckIcon, Clock, LocateFixed, PaperclipIcon, Utensils } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router";
import { Badge } from "@/components/reui/badge"
import {
  Stepper,
  //StepperContent,
  StepperIndicator,
  StepperItem,
  StepperNav,
  //StepperPanel,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/reui/stepper"
import { CircleNotchIcon } from "@phosphor-icons/react/dist/ssr";
//import { Button } from "@/components/ui/button";
export default function AppLayout() {
  const [currentStep, setCurrentStep] = useState(2)
  const steps = [
    {
      title: "Register Restaurant Name",
      icon: (
        <Utensils className="size-4" />
      ),
    },
    {
      title: "Address Info",
      icon: (
        <LocateFixed className="size-4" />
      ),
    },
    {
      title: "License Info",
      icon: (
        <PaperclipIcon className="size-4" />
      ),
    },
    {
      title: "Restaurant Timing",
      icon: (
        <Clock className="size-4" />
      ),
    },
  ]
  return (
    <div className="w-full h-screen">

      <Navbar />
      <Stepper
        value={currentStep}
        onValueChange={setCurrentStep}
        indicators={{
          completed: (
            <CheckIcon className="size-3.5" />
          ),
          loading: (
            <CircleNotchIcon className="size-3.5 animate-spin" />
          ),
        }}
        className="w-full flex flex-col items-center"
      >
        <StepperNav className="gap-3 max-w-170 m-auto " >
          {steps.map((step, index) => (
            <StepperItem
              key={index}
              step={index + 1}
              className="relative flex-1 items-start"
            >
              <StepperTrigger
                className="flex grow flex-col items-start justify-center gap-2.5"

              >
                <StepperIndicator className="data-[state=inactive]:border-border data-[state=inactive]:text-muted-foreground data-[state=completed]:bg-success size-8 border-2 data-[state=completed]:text-white data-[state=inactive]:bg-transparent">
                  {step.icon}
                </StepperIndicator>
                <div className="flex flex-col items-start gap-1">
                  <div className="text-muted-foreground text-[10px] font-semibold uppercase">
                    Step {index + 1}
                  </div>
                  <StepperTitle className="group-data-[state=inactive]/step:text-muted-foreground text-start text-base font-semibold">
                    {step.title}
                  </StepperTitle>
                  <div>
                    <Badge
                      size="sm"
                      variant="primary-light"
                      className="hidden group-data-[state=active]/step:inline-flex"
                    >
                      In Progress
                    </Badge>
                    <Badge
                      variant="success-light"
                      size="sm"
                      className="hidden group-data-[state=completed]/step:inline-flex"
                    >
                      Completed
                    </Badge>
                    <Badge
                      variant="secondary"
                      size="sm"
                      className="text-muted-foreground hidden group-data-[state=inactive]/step:inline-flex"
                    >
                      Pending
                    </Badge>
                  </div>
                </div>
              </StepperTrigger>

              {steps.length > index + 1 && (
                <StepperSeparator className="group-data-[state=completed]/step:bg-success absolute inset-x-0 start-9 top-4 m-0 group-data-[orientation=horizontal]/stepper-nav:w-[calc(100%-2rem)] group-data-[orientation=horizontal]/stepper-nav:flex-none" />
              )}
            </StepperItem>
          ))}
        </StepperNav>
        <Outlet context={{currentStep,setCurrentStep}}/>


      </Stepper>

    </div>
  )
}
