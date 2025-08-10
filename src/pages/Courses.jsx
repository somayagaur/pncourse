import React from 'react'
import { Link } from 'react-router-dom'


export default function Courses() {
  return (
    
    <>
    <div className='flex-grow-1'>
      <div className='container py-5'>
        <h2 className='text-center fw-bold mb-5'>Popular Courses</h2>
        <div className='row'>

          {/* col-1 */}
          <div className='col-md-4 mb-4'>
            <div className='card h-100 shadow-sm border-0 rounded-4'>
              <img src='https://res.cloudinary.com/dlgrvoo5l/image/upload/v1753215125/courses/pesmiaqp3c3a0pyoeja6.jpg' className='card-img-top p-3 course-image'/>
              <div className='card-body text-center'>
                <h5 className='card-title fw-semibold'>Complete Python Programming</h5>
                <p className='text-muted small'>Master Python from basics to a...</p>
                <p className='fw-bold text-primary'>₹7000</p>
                <a className='btn btn-outline-primary w-100 rounded-pill'>View Details</a>
              </div>
            </div>
          </div>

          {/* col-2 */}
          <div className='col-md-4 mb-4'>
            <img src='https://res.cloudinary.com/dlgrvoo5l/image/upload/v1753215220/courses/yj1i8qpmvqtezl6426ar.png' className='card-img-top p-3 course-image'/>
              <div className='card-body text-center'>
                <h5 className='card-title fw-semibold'>Full Stack Web Development</h5>
                <p className='text-muted small'>Learn MERN stack from scratch ...</p>
                <p className='fw-bold text-primary'>₹6000</p>
                <a className='btn btn-outline-primary w-100 rounded-pill'>View Details</a>
              </div>
          </div>

          {/* col-3 */}
          <div className='col-md-4 mb-4'>
            <img src='https://res.cloudinary.com/dlgrvoo5l/image/upload/v1753215296/courses/bazqkadphlh6kh6i4zn3.jpg' className='card-img-top p-3 course-image'/>
              <div className='card-body text-center'>
                <h5 className='card-title fw-semibold'>Learn MERN stack from scratch - MongoDB, Express, React, Node.js</h5>
                <p className='text-muted small'>Learn HTML, CSS, Bootstrap, an...</p>
                <p className='fw-bold text-primary'>₹2500</p>
                <a className='btn btn-outline-primary w-100 rounded-pill'>View Details</a>
              </div>
          </div>

          {/* col-4 */}
          <div className='col-md-4 mb-4'>
            <img src='https://res.cloudinary.com/dlgrvoo5l/image/upload/v1753215448/courses/efkaza400z4nxz5qxikm.jpg' className='card-img-top p-3 course-image'/>
              <div className='card-body text-center'>
                <h5 className='card-title fw-semibold'>Mastering PHP with Laravel Framework</h5>
                <p className='text-muted small'>A complete hands-on course to ...</p>
                <p className='fw-bold text-primary'>₹5000</p>
                <a className='btn btn-outline-primary w-100 rounded-pill'>View Details</a>
              </div>
          </div>

          {/* col-5 */}
          <div className='col-md-4 mb-4'>
            <img src='https://res.cloudinary.com/dlgrvoo5l/image/upload/v1753215536/courses/yjcadigqrtep2v1crj1j.jpg' className='card-img-top p-3 course-image'/>
              <div className='card-body text-center'>
                <h5 className='card-title fw-semibold'>Data Analytics Masterclass: From Basics to Insights</h5>
                <p className='text-muted small'>Learn how to gather, clean, an...</p>
                <p className='fw-bold text-primary'>₹12000</p>
                <a className='btn btn-outline-primary w-100 rounded-pill'>View Details</a>
              </div>
          </div>

          {/* col-6 */}
          <div className='col-md-4 mb-4'>
            <img src='https://res.cloudinary.com/dlgrvoo5l/image/upload/v1753215618/courses/wos2j8r1gn57kczzh8uy.jpg' className='card-img-top p-3 course-image'/>
              <div className='card-body text-center'>
                <h5 className='card-title fw-semibold'>Machine Learning in Python: From Zero to Hero</h5>
                <p className='text-muted small'>Master the fundamentals of Mac...</p>
                <p className='fw-bold text-primary'>₹11000</p>
                <a className='btn btn-outline-primary w-100 rounded-pill'>View Details</a>
              </div>
          </div>
          
        </div>
      </div>
    </div>
    </>
  )
}
