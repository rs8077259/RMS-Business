import { isRouteErrorResponse, useRouteError } from "react-router";

export default function FallBack() {
  const error = useRouteError()
  if (isRouteErrorResponse(error)) {
    switch (error.status) {
      case (404): return <>404</>
      case (403): return <>403</>
      default: return <>{ error.status}</>
    }
  }
}
