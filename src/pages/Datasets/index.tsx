import { Link } from 'react-router-dom'

export default function Datasets() {
  return (
    <main className="min-h-screen p-8">

      <Link
        to="/app"
        className="text-brand-teal"
      >
        Back to dashboard
      </Link>

      <h1 className="mt-4 text-3xl font-bold">
        Datasets
      </h1>

      <p className="mt-2 text-slate-500">
        Upload and manage your datasets.
      </p>

      <div className="mt-8 rounded-xl border-2
                      border-dashed border-slate-300
                      bg-white p-12 text-center">

        <p className="font-medium">
          Dataset upload
        </p>

        <p className="mt-2 text-sm text-slate-500">
          CSV and Excel ingestion will be implemented
          in the next development phase.
        </p>

      </div>

    </main>
  )
}