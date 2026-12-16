import { Button } from "@/components/ui/button"
import laravelAuthApi from "@/lib/authApi"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"

interface RestaurantInvite {
  name?: string
  trademark?: string
}

export default function EmployeeRequest() {
  const { id, token } = useParams<{ id: string; token: string }>()
  const navigate = useNavigate()

  const [restaurant, setRestaurant] = useState<RestaurantInvite | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)
  const [submitting, setSubmitting] = useState<"accept" | "reject" | null>(null)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    laravelAuthApi(`/employee/${id}/${token}`)
      .then((response) => {
        setRestaurant(response.data)
        setError(false)
      })
      .catch((err) => {
        console.error(err.response)
        setError(true)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [id, token])

  function handleResponse(accept: boolean) {
    setSubmitting(accept ? "accept" : "reject")
    laravelAuthApi
      .post(`/employee/${id}/${token}`, { accept })
      .then(() => {
        navigate("/dashboard/restaurant")
      })
      .catch((err) => {
        console.error(err.response)
        setSubmitting(null)
      })
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-lg">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center space-y-4 p-10">
            <div className="h-16 w-16 animate-pulse rounded-2xl bg-muted" />
            <div className="h-4 w-32 animate-pulse rounded bg-muted" />
            <div className="h-6 w-48 animate-pulse rounded bg-muted" />
            <div className="mt-4 flex w-full gap-3 pt-4">
              <div className="h-10 flex-1 animate-pulse rounded-md bg-muted" />
              <div className="h-10 flex-1 animate-pulse rounded-md bg-muted" />
            </div>
          </div>
        ) : error || !restaurant?.name ? (
          <div className="flex flex-col items-center p-10 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h2 className="text-lg font-semibold tracking-tight">
              Invitation Unavailable
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              This invitation link may have expired, already been used, or does not exist.
            </p>
            <Button
              variant="outline"
              className="mt-6 w-full"
              onClick={() => navigate("/dashboard/restaurant")}
            >
              Back to Dashboard
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center p-8 text-center">
            {/* Restaurant Logo / Fallback Monogram */}
            <div className="mb-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border bg-muted/50 shadow-sm">
              {restaurant.trademark && !imgError ? (
                <img
                  src={restaurant.trademark}
                  alt={`${restaurant.name} logo`}
                  className="h-full w-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="text-2xl font-bold uppercase text-muted-foreground">
                  {restaurant.name.charAt(0)}
                </span>
              )}
            </div>

            {/* Badge */}
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Team Invitation
            </span>

            {/* Title & Description */}
            <h1 className="mt-3 text-2xl font-bold tracking-tight">
              {restaurant.name}
            </h1>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              You have been invited to join <span className="font-medium text-foreground">{restaurant.name}</span> as a staff member.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 grid w-full grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="lg"
                disabled={submitting !== null}
                onClick={() => handleResponse(false)}
              >
                {submitting === "reject" ? "Declining..." : "Decline"}
              </Button>
              <Button
                size="lg"
                disabled={submitting !== null}
                onClick={() => handleResponse(true)}
              >
                {submitting === "accept" ? "Joining..." : "Accept Invite"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
