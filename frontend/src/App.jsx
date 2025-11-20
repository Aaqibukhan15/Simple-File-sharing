import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import { ToastContainer } from 'react-toastify';
import RouterHandler from './pages/RouterHandler'
import FileSharing from './pages/FileSharing'

function App() {
  const [isAuthenticated, setisAuthenticated] = useState(false);

  const PrivateRoute = ({ element }) => {
    return isAuthenticated ? element : <Navigate to='/login' />
  }
  return (
    <>

      <RouterHandler setisAuthenticated={setisAuthenticated} />
      <Routes>
        <Route path="/" element={<Navigate to='/login' />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={< PrivateRoute element={<Home />} />} />

      </Routes>
      <ToastContainer />
    </>
  )
}

export default App
