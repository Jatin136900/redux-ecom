import MainSection from './pages/MainSection'
import SingleProduct from './pages/SingleProduct'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Jatin from './components/Jatin'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import AddToCart from './pages/AddToCart'
import LoginPage from './pages/LoginPage'
import Logout from './pages/Logout'
import SignUp from './pages/SignUp'
import ProtectedRoute from './components/ProtectedRoute'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Jatin />,
    children: [
      { index: true, element: <MainSection /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "product/:id/:title", element: <SingleProduct /> },
      {
        path: "AddToCart",
        element: (
          <ProtectedRoute>
            <AddToCart />
          </ProtectedRoute>
        ),
      },
      { path: "LoginPage", element: <LoginPage /> },
      { path: "Logout", element: <Logout /> },
      { path: "SignUp", element: <SignUp /> },
      { path: "*", element: <NotFound /> },
    ]
  }
])

export default function App() {
  return <RouterProvider router={router} />
}
