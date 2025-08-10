import React from 'react'
import { Link } from 'react-router-dom'


export default function Login() {
  return (
    <>
      <div className='flex-grow-1'>
        <div className='container d-flex justify-content-center align-items-center 
        min-vh-100 bg-light'>
          <div className='card shadow-lg p-4 rounded-4 login-box'>
            <h3 className='text-center mb-4 text-primary'>Welcome Back!</h3>
            <form>
              <div className='mb-3'>
                <label className='form-lebel'>Email address</label>
                <input className='form-control' placeholder='Enter your email'></input>
              </div>
              <div className='mb-3'>
                <label className='form-lebel'>Password</label>
                <input className='form-control' placeholder='Enter your password'></input>
              </div>
              <div className='d-grid mb-3'>
                <button type='submit' className='btn btn-primary'>Login</button>
              </div>
              <div className='text-center'>
                <small>
                  Don't have an account?
                  <a href=''> Register</a>
                </small>
                <br/>
                <small>
                  <a href=''>Forgot Password?</a>
                </small>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
