import { Link } from 'react-router-dom'

import {
  Database,
  ChartColumn,
  ChartLine,
  FileText,
  UploadCloud,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'

const metrics = [
  {
    title: 'Datasets',
    value: 0,
    icon: Database,
  },
  {
    title: 'Analyses',
    value: 0,
    icon: ChartColumn,
  },
  {
    title: 'Visualisations',
    value: 0,
    icon: ChartLine,
  },
  {
    title: 'Reports',
    value: 0,
    icon: FileText,
  },
]

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">

      <section>

        <h1 className="text-3xl font-bold tracking-tight">
          Workspace overview
        </h1>

        <p className="mt-2 text-muted-foreground">
          Everything you need to understand your data.
        </p>

      </section>

      <section
        aria-label="Workspace metrics"
        className="grid gap-4 sm:grid-cols-2
                   xl:grid-cols-4"
      >

        {metrics.map((metric) => {
          const Icon = metric.icon

          return (
            <Card key={metric.title}>

              <CardHeader className="flex flex-row
                                     items-center
                                     justify-between">

                <CardDescription>
                  {metric.title}
                </CardDescription>

                <Icon className="size-5 text-primary" />

              </CardHeader>

              <CardContent>

                <p className="text-3xl font-bold">
                  {metric.value}
                </p>

              </CardContent>

            </Card>
          )
        })}

      </section>

      <Card>

        <CardContent className="flex min-h-80
                                flex-col items-center
                                justify-center gap-5
                                text-center">

          <div className="rounded-2xl bg-accent p-5">

            <UploadCloud
              className="size-10 text-accent-foreground"
            />

          </div>

          <div className="space-y-2">

            <h2 className="text-2xl font-semibold">
              Start your first analysis
            </h2>

            <p className="max-w-md
                          text-muted-foreground">

              Upload a dataset and start exploring
              patterns, statistics and meaningful insights.

            </p>

          </div>

          <Link
            to="/app/datasets"
            className="inline-flex items-center gap-2
                       rounded-lg bg-primary px-5 py-3
                       text-sm font-medium
                       text-primary-foreground
                       transition-opacity hover:opacity-90"
          >

            Upload dataset

            <ArrowRight className="size-4" />

          </Link>

        </CardContent>

      </Card>

      <Card>

        <CardHeader>

          <CardTitle>Recent datasets</CardTitle>

          <CardDescription>
            Your recently imported datasets
          </CardDescription>

        </CardHeader>

        <CardContent className="py-10 text-center">

          <Database className="mx-auto mb-3 size-8
                               text-muted-foreground" />

          <p className="text-sm text-muted-foreground">
            No datasets uploaded yet.
          </p>

        </CardContent>

      </Card>

      <div className="flex items-start gap-3
                      rounded-xl border bg-card p-4">

        <ShieldCheck className="size-5 shrink-0
                                text-primary" />

        <div>

          <p className="text-sm font-medium">
            Privacy-first analytics
          </p>

          <p className="mt-1 text-sm
                        text-muted-foreground">

            DataLens is designed to process your datasets
            locally in your browser.

          </p>

        </div>

      </div>

    </div>
  )
}