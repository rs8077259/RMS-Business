import Navbar from "@/components/app/Navbar";
import { CheckIcon, Clock, LocateFixed, PaperclipIcon, Utensils } from "lucide-react";
import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/reui/stepper";
import { CircleNotchIcon } from "@phosphor-icons/react/dist/ssr";

const STEPS = [
  {
    title: "Restaurant Info",
    pathSegment: "register",
    icon: <Utensils className="size-4" />,
  },
  {
    title: "Address",
    pathSegment: "address",
    icon: <LocateFixed className="size-4" />,
  },
  {
    title: "Licenses",
    pathSegment: "license",
    icon: <PaperclipIcon className="size-4" />,
  },
  {
    title: "Timings",
    pathSegment: "timing",
    icon: <Clock className="size-4" />,
  },
];

export default function FraLayout() {
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const matchedIndex = STEPS.findIndex((step) =>
      location.pathname.includes(step.pathSegment)
    );
    if (matchedIndex !== -1) {
      setCurrentStep(matchedIndex + 1);
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen w-full flex flex-col bg-background text-foreground">
      <Navbar />

      <Stepper
        value={currentStep}
        indicators={{
          completed: <CheckIcon className="size-4" />,
          loading: <CircleNotchIcon className="size-4 animate-spin" />,
        }}
        className="w-full flex-1 flex flex-col items-center px-4 pt-8 pb-12"
      >
        {/* Centered Stepper Container matching form alignment */}
        <div className="w-full max-w-2xl mb-8">
          <StepperNav className="w-full flex items-center justify-between gap-2">
            {STEPS.map((step, index) => {
              const stepNumber = index + 1;
              return (
                <StepperItem
                  key={step.title}
                  step={stepNumber}
                  className="relative flex-1 flex items-center last:flex-none"
                >
                  <StepperTrigger
                    type="button"
                    disabled
                    className="flex flex-col items-center gap-2 cursor-default disabled:opacity-100 group"
                  >
                    <StepperIndicator className="size-9 rounded-full border-2 transition-colors data-[state=inactive]:border-border/80 data-[state=inactive]:bg-card data-[state=inactive]:text-muted-foreground data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=completed]:border-emerald-500 data-[state=completed]:bg-emerald-500 data-[state=completed]:text-white">
                      {step.icon}
                    </StepperIndicator>

                    <div className="flex flex-col items-center text-center">
                      <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
                        Step {stepNumber}
                      </span>
                      <StepperTitle className="text-xs sm:text-sm font-medium whitespace-nowrap group-data-[state=inactive]/step:text-muted-foreground group-data-[state=active]/step:text-foreground">
                        {step.title}
                      </StepperTitle>
                    </div>
                  </StepperTrigger>

                  {STEPS.length > stepNumber && (
                    <StepperSeparator className="mx-2 sm:mx-3 -mt-6 h-[2px] flex-1 bg-border/70 group-data-[completed]/step:bg-emerald-500" />
                  )}
                </StepperItem>
              );
            })}
          </StepperNav>
        </div>

        {/* Active Step Form */}
        <main className="w-full flex-1 flex flex-col items-center">
          <Outlet context={{ currentStep, setCurrentStep }} />
        </main>
      </Stepper>
    </div>
  );
}
