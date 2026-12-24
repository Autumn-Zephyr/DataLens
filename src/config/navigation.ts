import {
  LayoutDashboard,
  Database,
  Eraser,
  ChartColumn,
  ChartLine,
  Sigma,
  Terminal,
  FileText,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

export interface NavigationItem {
  title: string
  path: string
  icon: LucideIcon
  description: string
}

export const navigationItems: NavigationItem[] = [
  {
    title: 'Overview',
    path: '/app',
    icon: LayoutDashboard,
    description: 'Your analytics workspace',
  },
  {
    title: 'Datasets',
    path: '/app/datasets',
    icon: Database,
    description: 'Upload and manage datasets',
  },
  {
    title: 'Data Cleaning',
    path: '/app/cleaning',
    icon: Eraser,
    description: 'Clean and transform your data',
  },
  {
    title: 'Exploratory Analysis',
    path: '/app/eda',
    icon: ChartColumn,
    description: 'Explore patterns in your data',
  },
  {
    title: 'Visualisations',
    path: '/app/visualisations',
    icon: ChartLine,
    description: 'Create interactive charts',
  },
  {
    title: 'Statistics',
    path: '/app/statistics',
    icon: Sigma,
    description: 'Perform statistical analysis',
  },
  {
    title: 'SQL Workspace',
    path: '/app/sql',
    icon: Terminal,
    description: 'Query your datasets using SQL',
  },
  {
    title: 'Reports',
    path: '/app/reports',
    icon: FileText,
    description: 'Generate analytical reports',
  },
]