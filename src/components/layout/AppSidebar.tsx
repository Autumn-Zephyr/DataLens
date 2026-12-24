import { Link, useLocation } from 'react-router-dom'

import {
  ChartNoAxesCombined,
  ShieldCheck,
} from 'lucide-react'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'

import { navigationItems } from '@/config/navigation'

export default function AppSidebar() {
  const location = useLocation()
  const { isMobile, setOpenMobile } = useSidebar()

  function handleNavigation() {
    if (isMobile) {
      setOpenMobile(false)
    }
  }

  return (
    <Sidebar collapsible="icon">

      <SidebarHeader className="border-b
                                border-sidebar-border p-3">

        <Link
          to="/"
          onClick={handleNavigation}
          className="flex items-center gap-3
                     overflow-hidden"
        >
          <div className="flex size-9 shrink-0
                          items-center justify-center
                          rounded-lg bg-sidebar-primary
                          text-sidebar-primary-foreground">

            <ChartNoAxesCombined className="size-5" />

          </div>

          <div className="min-w-0
                          group-data-[collapsible=icon]:hidden">

            <p className="text-lg font-bold">
              DataLens
            </p>

            <p className="text-xs opacity-70">
              Analytics workspace
            </p>

          </div>
        </Link>

      </SidebarHeader>

      <SidebarContent>

        <SidebarGroup>

          <SidebarGroupLabel>
            Workspace
          </SidebarGroupLabel>

          <SidebarGroupContent>

            <SidebarMenu>

              {navigationItems.map((item) => {
                const Icon = item.icon

                const isActive =
                  item.path === '/app'
                    ? location.pathname === '/app'
                    : location.pathname === item.path ||
                      location.pathname.startsWith(
                        `${item.path}/`
                      )

                return (
                  <SidebarMenuItem key={item.path}>

                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.title}
                      className="data-[active=true]:bg-sidebar-primary
                                 data-[active=true]:text-sidebar-primary-foreground"
                      render={
                        <Link
                          to={item.path}
                          onClick={handleNavigation}
                          aria-current={
                            isActive ? 'page' : undefined
                          }
                        />
                      }
                    >
                      <Icon />
                      <span>{item.title}</span>

                    </SidebarMenuButton>

                  </SidebarMenuItem>
                )
              })}

            </SidebarMenu>

          </SidebarGroupContent>

        </SidebarGroup>

      </SidebarContent>

      <SidebarFooter className="border-t
                                border-sidebar-border p-3">

        <div className="flex items-center gap-3">

          <ShieldCheck className="size-5 shrink-0
                                  text-teal-400" />

          <div className="min-w-0
                          group-data-[collapsible=icon]:hidden">

            <p className="text-sm font-medium">
              Private workspace
            </p>

            <p className="text-xs opacity-70">
              Your data stays local
            </p>

          </div>

        </div>

      </SidebarFooter>

    </Sidebar>
  )
}