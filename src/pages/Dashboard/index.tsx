import { Database, UploadCloud } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-brand-background p-8">

      <h1 className="text-3xl font-bold text-brand-navy">
        Welcome to DataLens
      </h1>

      <p className="mt-2 text-slate-500">
        Your personal data analytics workspace.
      </p>

      <section className="mt-8 rounded-2xl border
                          border-slate-200 bg-white p-10">

        <div className="flex flex-col items-center
                        gap-4 text-center">

          <div className="rounded-2xl bg-teal-50 p-5">
            <Database
              size={40}
              className="text-brand-teal"
            />
          </div>

          <h2 className="text-xl font-semibold">
            Start your first analysis
          </h2>

          <p className="max-w-md text-slate-500">
            Upload a dataset to explore its structure,
            discover patterns and generate insights.
          </p>

          <Link
            to="/app/datasets"
            className="flex items-center gap-2
                       rounded-lg bg-brand-teal
                       px-5 py-3 font-medium text-white"
          >
            <UploadCloud size={20} />
            Upload Dataset
          </Link>

        </div>

      </section>

    </main>
  )
}