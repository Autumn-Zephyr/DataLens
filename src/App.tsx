import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Landing from '@/pages/Landing'
import Dashboard from '@/pages/Dashboard'
import Datasets from '@/pages/Datasets'
import ThemePreview from '@/pages/ThemePreview'

import { useTheme } from '@/hooks/useTheme'

export default function App() {
  useTheme()

  return (
    <BrowserRouter>
      <Routes>
        {import.meta.env.DEV && (
          <Route
            path="/theme-preview"
            element={<ThemePreview />}
          />
        )}
        <Route
          path="/"
          element={<Landing />}
        />

        <Route
          path="/app"
          element={<Dashboard />}
        />

        <Route
          path="/app/datasets"
          element={<Datasets />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  )
}