import { Outlet } from 'react-router-dom'

import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar'

import AppSidebar from '@/components/layout/AppSidebar'
import WorkspaceHeader from '@/components/layout/WorkspaceHeader'

export default function WorkspaceLayout() {
  return (
    <SidebarProvider>

      <AppSidebar />

      <SidebarInset className="min-w-0 bg-background">

        <WorkspaceHeader />

        <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">

          <Outlet />

        </main>

      </SidebarInset>

    </SidebarProvider>
  )
}