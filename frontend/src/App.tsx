import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import ApplicationsPage from './pages/ApplicationsPage'

/**
 * App es el punto de entrada del routing.
 * - Layout envuelve todas las páginas (navbar + contenedor)
 * - Cada <Route> mapea una URL a una página
 * - Layout usa <Outlet /> para renderizar la página activa
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
