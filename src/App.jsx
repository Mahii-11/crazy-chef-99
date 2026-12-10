import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import AppLayout from './layout/AppLayout.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import MeetNusret from './pages/MeetNusret.jsx'
import NotFound from './pages/NotFound.jsx'
import Restaurants from './pages/Restaurants.jsx'
import SocialResponsibility from './pages/SocialResponsibility.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'meet-nusret-gokce', element: <MeetNusret /> },
      { path: 'restaurants', element: <Restaurants /> },
      { path: 'contact', element: <Contact /> },
      { path: 'social-responsibility', element: <SocialResponsibility /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
