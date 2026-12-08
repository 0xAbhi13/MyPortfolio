import { createBrowserRouter, RouterProvider, Outlet } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import ProjectDetailsPage from './pages/ProjectDetailsPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import VedaProjectsPage from './pages/VedaProjectsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import LenisProvider from './components/LenisProvider.jsx'

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/projects', element: <ProjectsPage /> },
      { path: '/veda', element: <VedaProjectsPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/project/:id', element: <ProjectDetailsPage /> },
      { path: '*', element: <HomePage /> },
    ],
  },
])

export default function App() {
  return (
    <LenisProvider>
      <RouterProvider router={router} />
    </LenisProvider>
  )
}
