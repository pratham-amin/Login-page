import React, { useState } from 'react';
import './login.css';

import { FaEnvelope, FaUser, FaLock } from "react-icons/fa";

const Login = () => {
  const [action, setAction] = useState('');

  const registerlink = () => {
    setAction('active');
  }

  const loginlink = () => {
    setAction('');
  }

  return (
    <div className={`wrapper ${action}`}>
      <div className='form-box-login'>
        <form action="">
          <h1>Login</h1>
          <div className='input-box'>
            <input type="text" placeholder='Username' required />
            <FaUser className='icon' />
          </div>
          <div className='input-box'>
            <input type="password" placeholder='Password' required />
            <FaLock className='icon' />
          </div>
          <div className='remember-forget'>
            <label>
              <input type="checkbox" />
              Remember 
            </label>
            <a href="#">Forgot Password</a>
          </div>
          <button type='submit'>Login</button>
          <div className='registerlink'>
            <p>Don't have an account? <a href="#" onClick={registerlink}>Register</a></p>
          </div>
        </form>
      </div>
      <div className='form-box-register'>
        <form action="">
          <h1>Register</h1>
          <div className='input-box'>
            <input type="text" placeholder='Username' required />
            <FaUser className='icon' />
          </div>
          <div className='input-box'>
            <input type="text" placeholder='Email' required />
            <FaEnvelope className='icon' />
          </div>
          <div className='input-box'>
            <input type="password" placeholder='Password' required />
            <FaLock className='icon' />
          </div>
          <div className='remember-forget'>
            <label>
              <input type="checkbox" />
              I agree to the terms & conditions
            </label>
          </div>
          <button type='submit'>Register</button>
          <div className='registerlink'>
            <p>Already have an account? <a href="#" onClick={loginlink}>Login</a></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
