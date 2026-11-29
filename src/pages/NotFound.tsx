import { SeoCustom } from "@/components/shared/Seo"
import { RouteButton } from "@/components/shared/Buttons"

export default function NotFoundPage() {
  return (
    <div className="mesh-bg flex min-h-svh flex-col items-center justify-center px-5 text-center">
      <SeoCustom title="Page not found | Zahara Flora" description="This page could not be found." path="/404" noindex />
      <p className="text-gradient font-display text-[9rem] leading-none font-extrabold sm:text-[14rem]">404</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">This petal drifted away</h1>
      <p className="mt-3 max-w-md text-sage-800/70">The page you're looking for doesn't exist — but plenty of beautiful setups do.</p>
      <div className="mt-8"><RouteButton to="/" variant="rose" size="lg">Back to home</RouteButton></div>
    </div>
  )
}
