import { useState } from 'react'

import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './auth/Login'
import Register from './auth/Register'
import { Toaster } from 'react-hot-toast'
import Profile from './pages/Profile'
import Employees from './pages/Employees'
import Logout from './pages/Logout'
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Login />
    },
    {
      path: "/register",
      element: <Register />
    },
    {
      path: "/profile",
      element: <Profile />
    }, 
    {
      path: "/employees",
      element: <Employees />
    }, 
    {
      path: "/logout",
      element: <Logout />
    }

  ])

  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  )
}

export default App
