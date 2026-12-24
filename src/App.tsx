import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import Landing from '@/pages/Landing'
import Dashboard from '@/pages/Dashboard'
import Datasets from '@/pages/Datasets'
import ComingSoon from '@/pages/ComingSoon'
import NotFound from '@/pages/NotFound'
import ThemePreview from '@/pages/ThemePreview'

import WorkspaceLayout from '@/components/layout/WorkspaceLayout'

import { useTheme } from '@/hooks/useTheme'

export default function App() {
  useTheme()

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Landing />} />

        <Route
          path="/app"
          element={<WorkspaceLayout />}
        >

          <Route index element={<Dashboard />} />

          <Route
            path="datasets"
            element={<Datasets />}
          />

          <Route
            path="cleaning"
            element={<ComingSoon />}
          />

          <Route
            path="eda"
            element={<ComingSoon />}
          />

          <Route
            path="visualisations"
            element={<ComingSoon />}
          />

          <Route
            path="statistics"
            element={<ComingSoon />}
          />

          <Route
            path="sql"
            element={<ComingSoon />}
          />

          <Route
            path="reports"
            element={<ComingSoon />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Route>

        {import.meta.env.DEV && (
          <Route
            path="/theme-preview"
            element={<ThemePreview />}
          />
        )}

        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  )
}