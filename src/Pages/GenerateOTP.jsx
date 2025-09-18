import React from 'react'
import './GenerateOTP.css'

export const GenerateOTP = () => {
  return (
    <div className='generate-otp'>
      <div className='otp-container'>
        <h1> OTP Verify</h1>
        <input type='text' placeholder='Enter the OTP'/>
        <p>It is valid for 5 minutes</p>
        <button>Verify OTP</button>
      </div>
    </div>
  )
}
