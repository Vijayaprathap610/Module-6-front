import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Flights from './Pages/Flights'
import BookingForm from './Pages/BookingForm'
import ManageBookings from './Pages/ManageBookings'
import Navbar from './Components/Navbar'
import ProtectedRoute from './Components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/book" element={
          <ProtectedRoute allow={['passenger']}>
            <BookingForm />
          </ProtectedRoute>
        } />
        <Route path="/manage" element={
          <ProtectedRoute allow={['admin', 'passenger']}>
            <ManageBookings />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>

  )
}

export default App