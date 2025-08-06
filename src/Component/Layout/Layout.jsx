import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router'

export default function Layout() {
  return (
    <div>

     

        <Navbar/>
         <h2 className='text-primary fs-1 fw-semibold text-center p-4 mt-4'>Fresh Store</h2>
        <Outlet/>
      
    </div>
  )
}
