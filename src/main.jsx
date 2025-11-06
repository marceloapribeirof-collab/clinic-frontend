import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/ClinicDashboard'
import './styles.css'
function PrivateRoute({children}){
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />
}
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/" element={<PrivateRoute><Dashboard/></PrivateRoute>} />
    </Routes>
  </BrowserRouter>
)
