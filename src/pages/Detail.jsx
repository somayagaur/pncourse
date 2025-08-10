import React from 'react'
import { Link } from 'react-router-dom'

export default function Detail() {
  return (
    <>
      <div className='flex-grow-1'>
        <div className='container py-5 mt-4'>
          <div className='row align-items-center g-5'>
            <div className='col-md-5'>
              <img src='https://res.cloudinary.com/dlgrvoo5l/image/upload/v1753215125/courses/pesmiaqp3c3a0pyoeja6.jpg' className='img-fluid rounded shadow-lg border' />
            </div>
            <div className='col-md-7'>
              <h2 className='fw-bold mb-3 text-primary'>
                Complete Python Programming
              </h2>

              <p className='text-muted mb-4 p-text'>
                Master Python from basics to advanced. Learn syntax, functions, OOP, file handling, modules, and more with real-world projects.
              </p>

              <ul className='list-group list-group-flush mb-3'>
                <li className='list-group-item d-fex justify-content-between'>
                  <strong>Price:</strong>₹7000
                </li>

                <li className='list-group-item d-fex justify-content-between'>
                  <strong>Duration:</strong>6 Months
                </li>
              </ul>
              <button className='btn btn-success px-4 py-2'>Login to Book</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
