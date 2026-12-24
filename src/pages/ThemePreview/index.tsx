import ThemeToggle from '@/components/layout/ThemeToggle'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'

export default function ThemePreview() {
  return (
    <main className="min-h-screen bg-background
                     p-6 text-foreground">

      <div className="mx-auto max-w-3xl space-y-8">

        <header className="flex items-center
                           justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold">
              DataLens
            </h1>

            <p className="text-muted-foreground">
              Design system preview
            </p>
          </div>

          <ThemeToggle />

        </header>

        <Card>
          <CardHeader>
            <CardTitle>Dataset overview</CardTitle>

            <CardDescription>
              Verify our light and dark themes.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">

            <div className="grid gap-4 sm:grid-cols-2">

              <Card>
                <CardContent className="p-6">
                  <p className="text-sm
                                text-muted-foreground">
                    Total rows
                  </p>

                  <p className="text-3xl font-bold">
                    12,450
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <p className="text-sm
                                text-muted-foreground">
                    Data completeness
                  </p>

                  <p className="text-3xl font-bold">
                    98.6%
                  </p>
                </CardContent>
              </Card>

            </div>

            <div className="flex flex-wrap gap-2">
              <Badge>Numerical</Badge>

              <Badge variant="secondary">
                Categorical
              </Badge>

              <Badge variant="outline">
                DateTime
              </Badge>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button>Primary action</Button>

              <Button variant="secondary">
                Secondary action
              </Button>

              <Button variant="outline">
                Cancel
              </Button>
            </div>

          </CardContent>
        </Card>

      </div>
    </main>
  )
}