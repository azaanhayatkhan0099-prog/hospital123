import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const features = [
    { icon: '📅', title: 'Book Appointment', desc: 'Schedule your visit online', link: '/booking', color: '#4A90D9' },
    { icon: '📊', title: 'Check Queue Status', desc: 'Real-time token updates', link: '/queue', color: '#5CB85C' },
    { icon: '🚨', title: 'Emergency Help', desc: 'Urgent care assistance', link: '/registration', color: '#E74C3C', urgent: true }
  ]

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Hospital Queue Management System</h1>
            <p className="hero-subtitle">Streamline your healthcare experience with seamless appointment booking and real-time queue management</p>
            <div className="hero-buttons">
              <Link to="/booking" className="btn btn-primary">Book Now</Link>
              <Link to="/queue" className="btn btn-outline">View Queue</Link>
            </div>
          </div>
          <div className="hero-illustration">
            <div className="illustration-card">
              <div className="hospital-image-container">
                <img 
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'%3E%3Crect fill='%23e8f4fd' width='400' height='250'/%3E%3Crect fill='%234A90D9' x='50' y='80' width='300' height='150' rx='8'/%3E%3Crect fill='%23fff' x='70' y='100' width='80' height='60' rx='4'/%3E%3Crect fill='%23fff' x='160' y='100' width='80' height='60' rx='4'/%3E%3Crect fill='%23fff' x='250' y='100' width='80' height='60' rx='4'/%3E%3Crect fill='%233A7BC8' x='70' y='170' width='80' height='60' rx='4'/%3E%3Crect fill='%233A7BC8' x='160' y='170' width='80' height='60' rx='4'/%3E%3Crect fill='%233A7BC8' x='250' y='170' width='80' height='60' rx='4'/%3E%3Crect fill='%2367C5FB' x='180' y='40' width='40' height='50' rx='4'/%3E%3Ctext fill='%23fff' x='200' y='235' font-family='Arial' font-size='16' text-anchor='middle'%3ECity General Hospital%3C/text%3E%3C/svg%3E" 
                  alt="Hospital Building" 
                  className="hospital-image"
                />
              </div>
              <div className="illustration-stats">
                <div className="stat">
                  <span className="stat-value">1,234</span>
                  <span className="stat-label">Patients Today</span>
                </div>
                <div className="stat">
                  <span className="stat-value">12</span>
                  <span className="stat-label">Doctors Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Quick Actions</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <Link key={index} to={feature.link} className={`feature-card ${feature.urgent ? 'feature-urgent' : ''}`}>
              <span className="feature-icon">{feature.icon}</span>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">50K+</span>
            <span className="stat-text">Happy Patients</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">100+</span>
            <span className="stat-text">Expert Doctors</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">24/7</span>
            <span className="stat-text">Support Available</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">15min</span>
            <span className="stat-text">Avg Wait Time</span>
          </div>
        </div>
      </section>
    </div>
  )
}