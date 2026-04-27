import React, { useState } from 'react'

export default function Registration() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    address: '',
    idProof: null,
    medicalReports: null
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.files[0] })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="registration-page">
        <div className="registration-container">
          <div className="success-message">
            <span className="success-icon">✓</span>
            <h2>Registration Successful!</h2>
            <p>Your details have been submitted. You can now book appointments.</p>
            <button onClick={() => setSubmitted(false)} className="btn btn-primary">Register Another</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="registration-page">
      <div className="page-header">
        <h1>E-Registration</h1>
        <p>Complete your patient registration</p>
      </div>
      <div className="registration-container">
        <form className="registration-form" onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Personal Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter your full name" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 9876543210" required />
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange} required>
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Your address" required />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Document Upload</h3>
            <div className="form-row">
              <div className="form-group">
                <label>ID Proof (Aadhaar/PAN/Voter ID)</label>
                <div className="file-upload">
                  <input type="file" onChange={(e) => handleFileChange(e, 'idProof')} accept=".pdf,.jpg,.jpeg,.png" required />
                  <span className="file-label">Choose file or drag here</span>
                </div>
              </div>
              <div className="form-group">
                <label>Medical Reports (if any)</label>
                <div className="file-upload">
                  <input type="file" onChange={(e) => handleFileChange(e, 'medicalReports')} accept=".pdf,.jpg,.jpeg,.png" />
                  <span className="file-label">Choose file or drag here</span>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full">Submit Registration</button>
        </form>
      </div>
    </div>
  )
}