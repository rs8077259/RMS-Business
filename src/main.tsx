import { createRoot } from "react-dom/client"
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Toaster } from "./components/ui/sonner.tsx";
import route from "./routes.ts";
import { TooltipProvider } from "./components/ui/tooltip.tsx";

const router = createBrowserRouter(route)

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <TooltipProvider>
      <RouterProvider router={router} />
    </TooltipProvider>
      <Toaster/>
    </ThemeProvider>
)
window.addEventListener('load', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/swd.js', {
      scope:'/dashboard'
    }).then((registration)=>console.log(registration)).catch(error=>console.log('sw register failed',error))
  }
})
