import React from 'react'
import { FaDumbbell } from 'react-icons/fa'
import './Header.css';
import { Link } from 'react-router-dom';
import { faInstagram , faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhoneFlip } from '@fortawesome/free-solid-svg-icons';



function Footer() {
  return (
        <div style={{backgroundColor:"#151515", height:"350px"}} className='text-light container-fluid mt-auto'>
          <div className='container container-row py-5 d-flex'>
              {/* About */}
              <div className='col-lg-4'>
                <div className='d-flex justify-content-center align-items-center'>
                  <FaDumbbell className='logo-icon'/>
                  <div className='logo-text px-2'>
                    <h3>DREAM</h3>
                    <span>FITNESS STUDIO</span>
                  </div>
                </div>
                <p className='mt-3'>Dream Fitness Studio is a place where fitness meets determination. <p>We provide a motivating environment, modern equipment and professional guidance to help you achieve your fitness goals.</p></p>
              </div>
              {/* Info */}
              <div className='col-lg-4 mx-5'>
                  <h3 className='fw-bold'>QUICK LINKS</h3>
                    <div className='d-flex row gap-2'>
                      <Link to={'/'} className='text-light text-decoration-none'>Home</Link>
                      <Link to={'/fitbrowse'} className='text-light text-decoration-none'>Fit Browse</Link>
                      <Link to={'/supplements'} className='text-light text-decoration-none'>Supplements</Link>
                      <Link to={'/membership'} className='text-light text-decoration-none'>Membership</Link>
                      <Link to={'/signup'} className='text-light text-decoration-none'>SignUp</Link>
                    </div>
              </div>
              {/* Contact Us */}
              <div className='col-lg-4 mx-4'>
                <h3 className='fw-bold '>CONTACT US</h3>
                <p><FontAwesomeIcon icon={faPhoneFlip} className='mx-2'/>+91894576123</p>
                <div className='d-flex'>
                  <p><FontAwesomeIcon icon={faInstagram} className='my-2 fw-bold fs-5 mx-1'/></p>
                  <p><FontAwesomeIcon icon={faWhatsapp}  className='my-2 fs-5 mx-1'/></p>
                </div>
              </div>  
               
            </div> 
            <p className='text-center'>&copy; Copyright reserved by Dream Fitness Studio</p>
        </div>
     
  )
}

export default Footer
