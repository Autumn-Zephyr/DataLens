import { useLocation } from 'react-router-dom'

import {
  SidebarTrigger,
} from '@/components/ui/sidebar'

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

import { Separator } from '@/components/ui/separator'

import ThemeToggle from '@/components/layout/ThemeToggle'

import { navigationItems } from '@/config/navigation'

export default function WorkspaceHeader() {
  const location = useLocation()

  const currentPage = navigationItems.find(
    (item) => item.path === location.pathname
  )

  return (
    <header
      className="sticky top-0 z-30 flex min-h-16
                 shrink-0 items-center justify-between
                 gap-3 border-b bg-background/95
                 px-4 backdrop-blur"
    >

      <div className="flex min-w-0 items-center gap-3">

        <SidebarTrigger />

        <Separator
          orientation="vertical"
          className="h-6"
        />

        <Breadcrumb>

          <BreadcrumbList>

            <BreadcrumbItem className="hidden sm:flex">
              Workspace
            </BreadcrumbItem>

            <BreadcrumbSeparator
              className="hidden sm:block"
            />

            <BreadcrumbItem>

              <BreadcrumbPage>
                {currentPage?.title ?? 'Workspace'}
              </BreadcrumbPage>

            </BreadcrumbItem>

          </BreadcrumbList>

        </Breadcrumb>

      </div>

      <ThemeToggle />

    </header>
  )
}