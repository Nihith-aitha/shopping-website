import React from 'react'
import './NewAccount.css'
import {Link} from 'react-router-dom'

export const NewAccount = () => {
  return (
    <div className='new-account'>
      <div className='new-account-container'>
        <h1>Create New Account</h1>
        <div className='new-account-fields'>
          <input type='text' placeholder='Your Name'/>
          <input type='email' placeholder='Email address'/>
          <input type='phone' placeholder='Phone number'/>
          <input type='address' placeholder='Address'/>
          <input type='password' placeholder='password'/>
        </div>
        <Link to='/GenerateOTP'><button>Create Account</button></Link>
      </div>
    </div>
  )
}
