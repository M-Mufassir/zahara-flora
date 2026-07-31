import { Link } from "react-router-dom"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="font-script text-lg text-primary">Oh no —</p>
      <h1 className="mt-2 font-heading text-4xl text-foreground">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you're looking for doesn't exist. Let's get you back to something beautiful.
      </p>
      <Link to="/" className={cn(buttonVariants(), "mt-6 bg-primary text-primary-foreground")}>
        Back to Home
      </Link>
    </div>
  )
}
