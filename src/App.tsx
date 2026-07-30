import { Route, Routes, useLocation } from "react-router-dom"
import { useEffect } from "react"

import { SiteLayout } from "@/components/layout/SiteLayout"
import HomePage from "@/pages/Home"
import AboutPage from "@/pages/About"
import StylingServicesPage from "@/pages/StylingServices"
import PackagesPage from "@/pages/Packages"
import PackageDetailPage from "@/pages/PackageDetail"
import GalleryPage from "@/pages/Gallery"
import ContactPage from "@/pages/Contact"
import NotFoundPage from "@/pages/NotFound"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [pathname])
  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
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
    </>
  )
}

export default App
