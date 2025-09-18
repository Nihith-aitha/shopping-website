import React from 'react'
import './LoginSignup.css'
import { Link } from 'react-router-dom'


 const LoginSignup = () => {
  return (
    <div className='login-signup'>
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <div className="loginsignup-fields">
          <input type="text" placeholder='Your Name'/>
          <input type="email" placeholder='Email address'/>
          <input type="password" placeholder='password'/>
        </div>
        <Link to='/Mens'><button onClick={() => alert('You are logged in successfully!')}>Continue</button></Link>
        <p className="loginsignup-login">Already have an account? 
          <Link to="/NewAccount"><span>Login</span></Link></p>
        <div className="loginsignup-agree">
          <input type="checkbox"  name='' id='' />
          <p> I agree to the terms of use and privacy policy</p>
        </div>
      </div>
    </div>
  )
}
export default LoginSignup;