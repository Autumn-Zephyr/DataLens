import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col
                     items-center justify-center
                     gap-5 bg-background p-6
                     text-center">

      <SearchX className="size-16 text-primary" />

      <p className="text-6xl font-bold">
        404
      </p>

      <h1 className="text-2xl font-semibold">
        Page not found
      </h1>

      <p className="text-muted-foreground">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/app"
        className="rounded-lg bg-primary px-5 py-3
                   text-sm font-medium
                   text-primary-foreground"
      >
        Return to workspace
      </Link>

    </main>
  )
}