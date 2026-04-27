import React, { useState } from 'react'

export default function Booking() {
  const [formData, setFormData] = useState({
    hospital: '',
    doctor: '',
    date: '',
    time: ''
  })
  const [token, setToken] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const hospitals = ['City General Hospital', 'Metro Medical Center', 'HealthCare Plus', 'Sunrise Hospital']
  const doctors = ['Dr. AzzySins - General Physician', 'Dr. Sarah Johnson - Cardiologist', 'Dr. Michael Chen - Pediatrician', 'Dr. Emily Brown - Dermatologist', 'Dr. James Wilson - Orthopedic']
  const timeSlots = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM']

  const handleSubmit = (e) => {
    e.preventDefault()
    const newToken = Math.floor(Math.random() * 100) + 1
    setToken(newToken)
    setSubmitted(true)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  if (submitted && token) {
    return (
      <div className="booking-page">
        <div className="booking-container">
          <div className="token-confirmation">
            <div className="token-icon">✓</div>
            <h2>Appointment Confirmed!</h2>
            <div className="token-number">
              <span>Your Token</span>
              <strong>#{token}</strong>
            </div>
            <div className="token-details">
              <p><strong>Hospital:</strong> {formData.hospital}</p>
              <p><strong>Doctor:</strong> {formData.doctor}</p>
              <p><strong>Date:</strong> {formData.date}</p>
              <p><strong>Time:</strong> {formData.time}</p>
            </div>
            <p className="token-note">Please arrive 15 minutes before your scheduled time.</p>
            <button onClick={() => { setSubmitted(false); setToken(null) }} className="btn btn-primary">Book Another</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="booking-page">
      <div className="page-header">
        <h1>Book Appointment</h1>
        <p>Schedule your visit with ease</p>
      </div>
      <div className="booking-container">
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Hospital</label>
            <select name="hospital" value={formData.hospital} onChange={handleChange} required>
              <option value="">Choose a hospital</option>
              {hospitals.map(h => <option key={h} value={h}>{h}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Choose Doctor</label>
            <select name="doctor" value={formData.doctor} onChange={handleChange} required>
              <option value="">Select a doctor</option>
              {doctors.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Select Date</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Select Time Slot</label>
              <select name="time" value={formData.time} onChange={handleChange} required>
                <option value="">Choose time</option>
                {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-full">Confirm Booking</button>
        </form>
      </div>
    </div>
  )
}