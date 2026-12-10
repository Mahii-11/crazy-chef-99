import { Outlet, ScrollRestoration } from 'react-router'
import { useSmoothScroll } from '../animations/useSmoothScroll.js'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

function AppLayout() {
  useSmoothScroll()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

export default AppLayout
