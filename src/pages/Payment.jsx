import React, { useState } from 'react'

export default function Payment() {
  const [selectedMethod, setSelectedMethod] = useState('')
  const [paymentComplete, setPaymentComplete] = useState(false)

  const amount = 500
  const tokenNumber = 'HQ-2024-0042'

  const paymentMethods = [
    { id: 'upi', icon: '📱', name: 'UPI', desc: 'Pay via Google Pay, PhonePe, Paytm' },
    { id: 'card', icon: '💳', name: 'Credit/Debit Card', desc: 'Visa, Mastercard, RuPay' },
    { id: 'netbanking', icon: '🏦', name: 'Net Banking', desc: 'All major banks supported' }
  ]

  const handlePayment = () => {
    if (selectedMethod) {
      setPaymentComplete(true)
    }
  }

  const handleDownload = () => {
    alert('Receipt downloaded!')
  }

  if (paymentComplete) {
    return (
      <div className="payment-page">
        <div className="payment-container">
          <div className="payment-success">
            <span className="success-icon">✓</span>
            <h2>Payment Successful!</h2>
            <div className="receipt">
              <div className="receipt-header">
                <h3>Payment Receipt</h3>
                <span className="receipt-token">{tokenNumber}</span>
              </div>
              <div className="receipt-details">
                <div className="receipt-row">
                  <span>Token Number</span>
                  <span>{tokenNumber}</span>
                </div>
                <div className="receipt-row">
                  <span>Amount Paid</span>
                  <span>₹{amount}</span>
                </div>
                <div className="receipt-row">
                  <span>Payment Method</span>
                  <span>{selectedMethod.toUpperCase()}</span>
                </div>
                <div className="receipt-row">
                  <span>Date</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
              </div>
              <button onClick={handleDownload} className="btn btn-outline btn-full">Download Receipt</button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="payment-page">
      <div className="page-header">
        <h1>Payment</h1>
        <p>Complete your payment to confirm booking</p>
      </div>
      <div className="payment-container">
        <div className="payment-summary">
          <h3>Payment Summary</h3>
          <div className="summary-row">
            <span>Token Number</span>
            <span>{tokenNumber}</span>
          </div>
          <div className="summary-row">
            <span>Consultation Fee</span>
            <span>₹{amount}</span>
          </div>
          <div className="summary-row total">
            <span>Total Amount</span>
            <span>₹{amount}</span>
          </div>
        </div>

        <div className="payment-methods">
          <h3>Select Payment Method</h3>
          <div className="methods-grid">
            {paymentMethods.map(method => (
              <div 
                key={method.id} 
                className={`method-card ${selectedMethod === method.id ? 'selected' : ''}`}
                onClick={() => setSelectedMethod(method.id)}
              >
                <span className="method-icon">{method.icon}</span>
                <h4>{method.name}</h4>
                <p>{method.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={handlePayment} 
          className="btn btn-primary btn-full"
          disabled={!selectedMethod}
        >
          Pay ₹{amount}
        </button>
      </div>
    </div>
  )
}