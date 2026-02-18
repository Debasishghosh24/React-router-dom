import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/18879d6d658d5b3764652fef462fe0f4.png'

const Navbar = () => {
  return (
    <div className='w-full bg-blue-950'>

      <div className=' flex  gap-25 items-center content-center h-25  top-0 Z-50 max-w-[1400px] px-38 pr-10 mx-auto md: px-10'>


        <div className='flex items-center'>
          <img
            src={logo}
            alt="logo"
            className='h-25 w-25 object-contain '
          />
        </div>




        <div className='text-center'>

          <h1 className=' md: block text-4xl font-extrabold md: text-3xl text-center text-white'>
            Government Of West Bengal
          </h1>

        </div>



        <div className='flex justify-end gap-8 text-xl'>
          <NavLink to="/" className={({ isActive }) =>
            isActive ? 'text-red-500 font-bold' : 'text-white'
          }>Home</NavLink>

          <NavLink to="/about" className={({ isActive }) =>
            isActive ? 'text-red-500 font-bold' : 'text-white'
          }> Yuva Sathi</NavLink>

          <NavLink to="/contact" className={({ isActive }) =>
            isActive ? 'text-red-500 font-bold' : 'text-white'
          }>Kanyashree</NavLink>

          <NavLink to="/help" className={({ isActive }) =>
            isActive ? 'text-red-500 font-bold' : 'text-white'
          }>Help</NavLink>

        </div>



      </div>

    </div>





  )
}

export default Navbar


