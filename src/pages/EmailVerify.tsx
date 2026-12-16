import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams, Link } from "react-router";
import { toast } from "sonner";
import laravelAuthApi from "@/lib/authApi";

export default function EmailVerify() {
  const { id, token } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState("verifying"); // "verifying" | "success" | "error"
  const [message, setMessage] = useState("Please wait while we confirm your email address...");
  const hasFetched = useRef(false);

  useEffect(() => {
    // Prevent duplicate API calls in React Strict Mode
    if (hasFetched.current) return;
    hasFetched.current = true;

    const expires = searchParams.get("expires");
    const signature = searchParams.get("signature");

    if (!id || !token || !expires || !signature) {
      setStatus("error");
      setMessage("This verification link is incomplete or invalid.");
      return;
    }

    laravelAuthApi
      .get(`/email/verify/${id}/${token}`, {
        params: { expires, signature },
      })
      .then((response) => {
        if (response.status === 200) {
          setStatus("success");
          setMessage("Your email address has been verified. You can now access your account.");
          toast.success("Email verified", {
            description: "Your email verification was successful.",
          });
        }
      })
      .catch((error) => {
        setStatus("error");
        const errorMsg =
          error.response?.data?.message ||
          "This verification link has expired or is invalid. Please request a new one.";
        setMessage(errorMsg);
        toast.error("Verification failed", {
          description: errorMsg,
        });
      });
  }, [id, token, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-slate-200/80 text-center">
        {/* Status Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full">
          {status === "verifying" && (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <svg
                className="h-8 w-8 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            </div>
          )}

          {status === "success" && (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.2"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
          )}

          {status === "error" && (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.2"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          )}
        </div>

        {/* Heading */}
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          {status === "verifying" && "Verifying your email"}
          {status === "success" && "Email Verified!"}
          {status === "error" && "Verification Failed"}
        </h1>

        {/* Description */}
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{message}</p>

        {/* Action Buttons */}
        <div className="mt-8">
          {status === "verifying" && (
            <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
              <span>Securing your account</span>
              <span className="animate-pulse">...</span>
            </div>
          )}

          {status === "success" && (
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Continue to Dashboard
            </button>
          )}

          {status === "error" && (
            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-slate-800 transition-colors"
              >
                Back to Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
