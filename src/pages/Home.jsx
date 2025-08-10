import React from 'react'
import { Link } from 'react-router-dom'


export default function Home() {
  return (
    <>
      <div >
        <div className=' position-relative'>
          <img src="https://pninfosys.org/bannerFinal.jpg" className='image position-absolute' />
          <br /><br /><br /><br /><br /><br /><br /><br />
          <div className='image-text container position-relative'>
            <center>
              <h1 className=' align-item-center fw-bold display-3'>Welcome to PNCOURSE</h1>
              <p className=' align-item-center lead fs-4'>Join industry-ready tech courses and supercharge your career today!</p>
              <button className='btn btn-light btn Btn py-2 px-4 mt-4 rounded-pill'>Explore Courses</button>
            </center>
          </div>       
        </div>

        {/* <section class="py-5 bg-light">
          <div class="container">
            <h2 class="text-center fw-bold mb-5">🔥 Popular Courses</h2>
            <div class="row g-4">
              <div class="col-12 text-center text-muted">
                <p>No courses available.</p>
              </div>
            </div>
          </div>
        </section> */}
      </div>
      <br /><br /><br /><br /><br /><br />
      <section className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center fw-bold mb-5">🔥 Popular Courses</h2>
            <div className="row g-4">
              <div className="col-12 text-center text-muted">
                <p>No courses available.</p>
              </div>
            </div>
          </div>
        </section>

        <div className='py-5'>
          <div className='container'>
            <h2 className='text-center fw-bold mb-5'>Why Choose PNCOURSE?</h2>
            <div className='row text-center g-4'>
              <div className='col-md-4'>
                <div className='p-4 border rounded-4 shadow-sm h-100 bg-white'>
                  <i className="fa-solid fa-user-check fs-1 text-primary mb-3"></i>
                  <h5>Expert Trainers</h5>
                  <p className='text-muted'>Learn From professionals with real industry exposure.</p>
                </div>
              </div>
              <div className='col-md-4'>
                <div className='p-4 border rounded-4 shadow-sm h-100 bg-white'>
                  <i className="fa-solid fa-briefcase" style={{ color: "green", fontSize: "40px" }}></i>
                  <h5>Career Support</h5>
                  <p className='text-muted'>Get placement help, resume reviews & interview prep.</p>
                </div>
              </div>
              <div className='col-md-4'>
                <div className='p-4 border rounded-4 shadow-sm h-100 bg-white'>
                  <i className="fa-solid fa-laptop" style={{ color: "gold", fontSize: "40px" }}></i>
                  <h5>Project-Based Learning</h5>
                  <p className='text-muted'>Build real project to strengthen hands-on skills.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}
