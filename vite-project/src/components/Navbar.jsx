import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/18879d6d658d5b3764652fef462fe0f4.png'

const Navbar = () => {
  return (
    <div className='bg-gradient-to-r from-teal-400 to-teal-200
 grid grid-cols-3 items-center px-16 h-24 fixed top-0 left-0 w-full z-50'>

    
      <div className='flex items-center'>
        <img 
          src={logo} 
          alt="logo" 
          className='h-25 w-25 object-contain rounded-full'
        />
      </div>
       


      
      <div className='text-center'>

        <h1 className='text-3xl font-extrabold  text-white'>
            Government Of West Bengal
        </h1>

      </div>


      
      <div className='flex justify-end gap-8 text-xl'>
        <NavLink to="/" className={({isActive}) =>
          isActive ? 'text-red-500 font-bold' : 'text-black'
        }>Home</NavLink>

        <NavLink to="/about" className={({isActive}) =>
          isActive ? 'text-red-500 font-bold' : 'text-black'
        }> Yuva Sathi</NavLink>

        <NavLink to="/contact" className={({isActive}) =>
          isActive ? 'text-red-500 font-bold' : 'text-black'
        }>Kanyashree</NavLink>

        <NavLink to="/help" className={({isActive}) =>
          isActive ? 'text-red-500 font-bold' : 'text-black'
        }>Help</NavLink>
      </div>

    </div>
  )
}

export default Navbar


