import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import { Clock, Pencil, Plus, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import Loader from "@/components/loader-ui/Loader";
import laravelAuthApi from "@/lib/authApi";
import { toast } from "sonner";
import type { AxiosError } from "axios";
import { useNavigate, useParams } from "react-router";

type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

type Timing = {
  open: string | null;
  close: string | null;
};

type WeekTime = Record<DayIndex, Timing>;

// 0 -> Sunday, 1 -> Monday ... 6 -> Saturday (rendered Mon–Sun in UI)
const DAYS: { day: DayIndex; short: string; full: string }[] = [
  { day: 1, short: "Mon", full: "Monday" },
  { day: 2, short: "Tue", full: "Tuesday" },
  { day: 3, short: "Wed", full: "Wednesday" },
  { day: 4, short: "Thu", full: "Thursday" },
  { day: 5, short: "Fri", full: "Friday" },
  { day: 6, short: "Sat", full: "Saturday" },
  { day: 0, short: "Sun", full: "Sunday" },
];

const INITIAL_WEEK_TIME: WeekTime = {
  0: { open: null, close: null },
  1: { open: null, close: null },
  2: { open: null, close: null },
  3: { open: null, close: null },
  4: { open: null, close: null },
  5: { open: null, close: null },
  6: { open: null, close: null },
};

function formatTime12h(time24: string | null) {
  if (!time24) return "";
  const [hourStr, minute] = time24.split(":");
  const hour = Number(hourStr);
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minute} ${period}`;
}

export default function RestaurantTiming() {
  const params = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [weekTime, setWeekTime] = useState<WeekTime>(INITIAL_WEEK_TIME);
  const [openTime, setOpenTime] = useState("");
  const [closeTime, setCloseTime] = useState("");
  const [selectedDays, setSelectedDays] = useState<DayIndex[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const openDaysCount = Object.values(weekTime).filter(
    (slot) => slot.open && slot.close
  ).length;

  function toggleDay(day: DayIndex) {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  }

  function openDialogForDay(day: DayIndex) {
    const existing = weekTime[day];
    setOpenTime(existing.open || "09:00");
    setCloseTime(existing.close || "22:00");
    setSelectedDays([day]);
    setDialogOpen(true);
  }

  function handleApplyHours() {
    if (!openTime || !closeTime || selectedDays.length === 0) return;

    setWeekTime((prev) => {
      const updated = { ...prev };
      for (const day of selectedDays) {
        updated[day] = { open: openTime, close: closeTime };
      }
      return updated;
    });

    setDialogOpen(false);
  }

  function clearDay(day: DayIndex) {
    setWeekTime((prev) => ({
      ...prev,
      [day]: { open: null, close: null },
    }));
  }

  async function send() {
    setSubmitting(true);
    try {
      // Sends numeric day keys 0..6 with nullable open/close times
      const payload: WeekTime = {
        0: { open: weekTime[0].open || null, close: weekTime[0].close || null },
        1: { open: weekTime[1].open || null, close: weekTime[1].close || null },
        2: { open: weekTime[2].open || null, close: weekTime[2].close || null },
        3: { open: weekTime[3].open || null, close: weekTime[3].close || null },
        4: { open: weekTime[4].open || null, close: weekTime[4].close || null },
        5: { open: weekTime[5].open || null, close: weekTime[5].close || null },
        6: { open: weekTime[6].open || null, close: weekTime[6].close || null },
      };

      const response = await laravelAuthApi.post(
        `restaurant/${params.id}/timing`,
        payload
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Restaurant timings saved", {
          description: "Your onboarding is complete!",
        });
        navigate(`/dashboard/restaurant/${params.id}/`);
      }
    } catch (error) {
      const err = error as AxiosError;
      if (err.response?.status === 400 || err.response?.status === 422) {
        toast.error("Invalid timing format", {
          description: "Please verify your opening and closing hours.",
        });
      } else {
        toast.error("Failed to save timings. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-lg border-border/60 bg-card shadow-lg">
      <CardHeader className="space-y-1 text-center pb-3">
        <CardTitle className="text-xl font-semibold tracking-tight">
          Operating Hours
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Set your weekly opening and closing schedule. Click any day to edit.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3 pt-1">
        {/* Status Summary Bar */}
        <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
          <span>
            {openDaysCount === 0
              ? "No open days configured yet"
              : `Open ${openDaysCount} ${openDaysCount === 1 ? "day" : "days"} a week`}
          </span>
          {openDaysCount > 0 && (
            <button
              type="button"
              onClick={() => setWeekTime(INITIAL_WEEK_TIME)}
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <RotateCcw className="size-3" />
              Reset all
            </button>
          )}
        </div>

        {/* Weekly Schedule List */}
        <div className="divide-y divide-border/50 rounded-xl border border-border/60 bg-background/40 overflow-hidden">
          {DAYS.map(({ day, short, full }) => {
            const slot = weekTime[day];
            const isOpen = Boolean(slot.open && slot.close);

            return (
              <div
                key={day}
                className={`group flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                  isOpen
                    ? "bg-card/80 hover:bg-muted/30"
                    : "hover:bg-muted/20"
                }`}
              >
                {/* Left: Status Dot + Day Name */}
                <div className="flex items-center gap-3 min-w-[120px]">
                  <span
                    className={`size-2 rounded-full shrink-0 transition-colors ${
                      isOpen
                        ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                        : "bg-muted-foreground/30"
                    }`}
                  />
                  <span
                    className={`text-sm font-medium leading-none ${
                      isOpen ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <span className="hidden sm:inline">{full}</span>
                    <span className="sm:hidden">{short}</span>
                  </span>
                </div>

                {/* Right: Hours Pill or Quick Add */}
                {isOpen ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openDialogForDay(day)}
                      className="inline-flex items-center gap-2 rounded-md border border-border/60 bg-background/80 px-2.5 py-1 text-xs font-mono text-foreground hover:border-primary/50 hover:bg-muted/50 transition-colors"
                    >
                      <span>{formatTime12h(slot.open)}</span>
                      <span className="text-muted-foreground">→</span>
                      <span>{formatTime12h(slot.close)}</span>
                      <Pencil className="size-3 text-muted-foreground ml-0.5" />
                    </button>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => clearDay(day)}
                      title={`Mark ${full} as closed`}
                      className="size-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    >
                      <X className="size-3.5" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground/70">
                      Closed
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => openDialogForDay(day)}
                      className="h-7 px-2 text-xs text-primary hover:text-primary hover:bg-primary/10 gap-1"
                    >
                      <Plus className="size-3" />
                      Add
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>

      <CardFooter className="flex flex-col sm:flex-row items-center gap-3 pt-2 pb-6">
        <Dialog
          open={dialogOpen}
          onOpenChange={(nextOpen) => {
            setDialogOpen(nextOpen);
            if (!nextOpen) {
              setOpenTime("");
              setCloseTime("");
              setSelectedDays([]);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto h-10 gap-1.5"
            >
              <Plus className="size-4" />
              Bulk Set Hours
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Clock className="size-4 text-primary" />
                Set Operating Hours
              </DialogTitle>
              <DialogDescription>
                Choose opening and closing times and apply them to one or more days.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 py-2">
              {/* Time Pickers */}
              <div className="grid grid-cols-2 gap-3">
                <Field className="space-y-1.5">
                  <FieldLabel
                    htmlFor="open-time"
                    className="text-xs font-medium text-muted-foreground"
                  >
                    Opens At
                  </FieldLabel>
                  <Input
                    id="open-time"
                    type="time"
                    value={openTime}
                    onChange={(e) => setOpenTime(e.target.value)}
                    className="h-10 bg-background/60"
                  />
                </Field>

                <Field className="space-y-1.5">
                  <FieldLabel
                    htmlFor="close-time"
                    className="text-xs font-medium text-muted-foreground"
                  >
                    Closes At
                  </FieldLabel>
                  <Input
                    id="close-time"
                    type="time"
                    value={closeTime}
                    onChange={(e) => setCloseTime(e.target.value)}
                    className="h-10 bg-background/60"
                  />
                </Field>
              </div>

              {/* Day Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">
                    Apply to Days
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDays([1, 2, 3, 4, 5])}
                      className="text-xs text-primary hover:underline"
                    >
                      Weekdays
                    </button>
                    <span className="text-muted-foreground/40">•</span>
                    <button
                      type="button"
                      onClick={() => setSelectedDays([1, 2, 3, 4, 5, 6, 0])}
                      className="text-xs text-primary hover:underline"
                    >
                      All Days
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {DAYS.map(({ day, short }) => (
                    <Toggle
                      key={day}
                      size="sm"
                      variant="outline"
                      pressed={selectedDays.includes(day)}
                      onPressedChange={() => toggleDay(day)}
                      className="h-9 px-0 text-xs font-medium data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                    >
                      {short}
                    </Toggle>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="button"
                disabled={!openTime || !closeTime || selectedDays.length === 0}
                onClick={handleApplyHours}
              >
                Apply Hours
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="w-full sm:flex-1">
          <Loader displayText="Saving timings..." show={submitting}>
            <Button
              type="button"
              className="w-full h-10 font-medium"
              disabled={submitting || openDaysCount === 0}
              onClick={send}
            >
              Complete Registration
            </Button>
          </Loader>
        </div>
      </CardFooter>
    </Card>
  );
}
