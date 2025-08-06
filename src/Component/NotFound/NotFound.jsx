import React from 'react'
import NotFoundError from '../../assets/undraw_page-not-found_6wni.png'

export default function NotFound() {
  return (
    <div className='d-flex w-100 vh-100 justify-content-center flex-column align-items-center'>

        <img  className=' w-25' src={NotFoundError} alt="" />
        <div className='mt-3'>
              <p className='fs-5 fw-bold text-primary'>page you are looking for not found 🥺</p>
        </div>
      
      
    </div>
  )
}
