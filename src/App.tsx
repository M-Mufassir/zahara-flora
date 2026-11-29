import { lazy, Suspense, useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import { SiteLayout } from "@/components/layout/SiteLayout"
import { getLenis } from "@/lib/lenis"
import HomePage from "@/pages/Home"

const AboutPage = lazy(() => import("@/pages/About"))
const StylingServicesPage = lazy(() => import("@/pages/StylingServices"))
const PackagesPage = lazy(() => import("@/pages/Packages"))
const PackageDetailPage = lazy(() => import("@/pages/PackageDetail"))
const GalleryPage = lazy(() => import("@/pages/Gallery"))
const ContactPage = lazy(() => import("@/pages/Contact"))
const NotFoundPage = lazy(() => import("@/pages/NotFound"))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    const l = getLenis()
    if (l) l.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-svh" />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/styling-services" element={<StylingServicesPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/packages/:id" element={<PackageDetailPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
