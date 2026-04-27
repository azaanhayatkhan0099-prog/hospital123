import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Booking from './pages/Booking'
import QueueStatus from './pages/QueueStatus'
import Registration from './pages/Registration'
import Payment from './pages/Payment'
import './index.css'

export default function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <div className="app-container">
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/queue" element={<QueueStatus />} />
              <Route path="/registration" element={<Registration />} />
              <Route path="/payment" element={<Payment />} />
            </Routes>
          </main>
          <Notifications />
        </div>
      </div>
    </Router>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">🏥</span>
          <span className="logo-text">MedQueue</span>
        </div>
        <nav className="nav">
          <a href="/" className="nav-link">Home</a>
          <a href="/booking" className="nav-link">Book Appointment</a>
          <a href="/queue" className="nav-link">Queue Status</a>
          <a href="/registration" className="nav-link">E-Registration</a>
          <a href="/payment" className="nav-link">Payment</a>
        </nav>
      </div>
    </header>
  )
}

function Notifications() {
  const notifications = [
    { id: 1, type: 'success', message: 'Your turn soon! Token #42', time: '2 min ago' },
    { id: 2, type: 'warning', message: 'Appointment reminder: Dr. AzzySins at 2:00 PM', time: '30 min ago' },
    { id: 3, type: 'error', message: 'Delay alert: 15 min wait expected', time: '1 hour ago' }
  ]

  return (
    <div className="notifications-sidebar">
      <h3 className="notifications-title">🔔 Notifications</h3>
      <div className="notifications-list">
        {notifications.map(notif => (
          <div key={notif.id} className={`notification notification-${notif.type}`}>
            <span className="notification-icon">
              {notif.type === 'success' ? '✓' : notif.type === 'warning' ? '!' : '⚠'}
            </span>
            <div className="notification-content">
              <p className="notification-message">{notif.message}</p>
              <span className="notification-time">{notif.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}