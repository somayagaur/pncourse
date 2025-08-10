import React from 'react'
import { Link } from 'react-router-dom'


export default function Footer() {
  return (
    <>
      <div className='bg-primary text-white pt-5 mt=auto'>
        <div className='container'>
          <div className='row text-center text-md-start'>
            <div className='col-md-4 mb-4'>
              <img src='https://pninfosys.com/assets/colorlogo-BagIKm6w.png' alt='' className='footer-image' />
              <p className='mt-3 fw-semibold '>PNCOURSE - Learn | Practice | Grow</p>
            </div>

            <div className='col-md-4 mb-4'>
              <h5 className='fw-bold mb-3'>Quick Links</h5>
              <ul className='list-unstyle footer-list'>
                <li>
                  <a className='text-white text-decoration-none'>Home</a>
                </li>
                <li>
                  <a className='text-white text-decoration-none'>Courses</a>
                </li>
                <li>
                  <a className='text-white text-decoration-none'>Login</a>
                </li>
                <li>
                  <a className='text-white text-decoration-none'>My Booking</a>
                </li>

              </ul>
            </div>

            <div className='col-md-4 mb-4'>
              <h5 className='fw-bold mb-3'>Contact Us</h5>
              <p className='mb-1'><i className="fa-solid fa-envelope"></i>  info@pncourse.com</p>
              <p className='mb-1'><i className="fa-solid fa-phone"></i> +91 7000846823</p>
            </div>

          </div>
          <hr className='border-light'/>
          <p className='text-center mb-0 fw-semibold'>© 2025 PNCOURSE. All Rights Reserved.</p>
        </div>
        <br/>
      </div>
    </>
  )
}
