import { Construction } from 'lucide-react'
import { useLocation } from 'react-router-dom'

import { navigationItems } from '@/config/navigation'

import { Badge } from '@/components/ui/badge'

import {
  Card,
  CardContent,
} from '@/components/ui/card'

export default function ComingSoon() {
  const location = useLocation()

  const page = navigationItems.find(
    (item) => item.path === location.pathname
  )

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          {page?.title ?? 'Module'}
        </h1>

        <p className="mt-2 text-muted-foreground">
          {page?.description}
        </p>
      </div>

      <Card>

        <CardContent className="flex min-h-80
                                flex-col items-center
                                justify-center gap-4
                                text-center">

          <div className="rounded-2xl bg-accent p-5">

            <Construction
              className="size-10 text-accent-foreground"
            />

          </div>

          <Badge variant="secondary">
            Under development
          </Badge>

          <h2 className="text-xl font-semibold">
            This module is coming soon
          </h2>

          <p className="max-w-md text-sm
                        text-muted-foreground">

            We are building this feature as part of
            the DataLens analytics workspace.

          </p>

        </CardContent>

      </Card>

    </div>
  )
}