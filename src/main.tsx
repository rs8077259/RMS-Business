import { createRoot } from "react-dom/client"
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Toaster } from "./components/ui/sonner.tsx";
import route from "./routes.ts";

const router = createBrowserRouter(route)

createRoot(document.getElementById("root")!).render(
      <ThemeProvider>
      <RouterProvider router={router} />
      <Toaster/>
    </ThemeProvider>
)
