import { Link } from 'react-router-dom'
import { ChartNoAxesCombined, ArrowRight } from 'lucide-react'

export default function Landing() {
  return (
    <main className="min-h-screen bg-brand-background">

      <nav className="flex items-center justify-between
                      border-b border-slate-200
                      bg-white px-6 py-5 md:px-16">

        <Link to="/" className="flex items-center gap-2">
          <ChartNoAxesCombined
            className="text-brand-teal"
            size={30}
          />

          <span className="text-2xl font-bold text-brand-navy">
            DataLens
          </span>
        </Link>

        <Link
          to="/app"
          className="rounded-lg bg-brand-navy
                     px-5 py-2.5 text-sm
                     font-medium text-white"
        >
          Launch App
        </Link>

      </nav>

      <section className="mx-auto flex max-w-5xl
                          flex-col items-center
                          px-6 py-24 text-center md:py-32">

        <span className="mb-6 rounded-full
                         bg-teal-50 px-4 py-2
                         text-sm font-medium text-brand-teal">
          Privacy-first · No-code analytics
        </span>

        <h1 className="text-4xl font-bold tracking-tight
                       text-brand-navy md:text-6xl">

          From raw data to

          <span className="block text-brand-teal">
            meaningful insights.
          </span>

        </h1>

        <p className="mt-6 max-w-2xl text-lg
                      leading-relaxed text-slate-600">

          Explore, clean, visualise and analyse your
          datasets directly in your browser.
          No programming knowledge required.

        </p>

        <Link
          to="/app"
          className="mt-8 flex items-center gap-3
                     rounded-xl bg-brand-teal
                     px-7 py-4 font-semibold text-white
                     transition-colors hover:bg-teal-700"
        >
          Start Exploring
          <ArrowRight size={20} />
        </Link>

        <p className="mt-4 text-sm text-slate-500">
          Free to use. No account required.
        </p>

      </section>

    </main>
  )
}