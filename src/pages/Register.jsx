import React from 'react'
import { Link } from 'react-router-dom'


export default function Register() {
  return (
    <>
      <div className='flex-grow-1'>
        <div className='container d-flex justify-content-center align-items-center 
        min-vh-100 bg-light'>
          <div className='card shadow-lg p-4 rounded-4 login-box'>
            <h3 className='text-center mb-4 text-dark'>Create Account</h3>
            <form>
              <div className='mb-3'>
                <label className='form-lebel'>Name</label>
                <input className='form-control' placeholder='Enter your name'></input>
              </div>
              <div className='mb-3'>
                <label className='form-lebel'>Email address</label>
                <input className='form-control' placeholder='Enter your email'></input>
              </div>
              <div className='mb-3'>
                <label className='form-lebel'>Password</label>
                <input className='form-control' placeholder='Enter your password'></input>
              </div>
              <div className='d-grid mb-3'>
                <button type='submit' className='btn btn-primary'>Submit</button>
              </div>
              <div className='text-center'>
                <small>
                  Already have an account?
                  <a href=''>  Login here</a>
                </small>
                
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
