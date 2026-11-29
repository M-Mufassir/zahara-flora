import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import "@fontsource-variable/bricolage-grotesque"
import "@fontsource-variable/plus-jakarta-sans"
import "@fontsource/instrument-serif/400-italic.css"
import "@fontsource/instrument-serif/400.css"
import "swiper/css"
import "swiper/css/effect-coverflow"
import "swiper/css/effect-creative"
import "swiper/css/pagination"
import "swiper/css/navigation"
import "swiper/css/zoom"
import "./index.css"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
