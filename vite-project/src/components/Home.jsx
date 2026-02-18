import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import picture from '../assets/Screenshot 2026-02-16 at 3.42.53 PM.png'

import picture3 from '../assets/picture3.png'
import picture4 from '../assets/picture4.png'
import picture5 from '../assets/picture5.png'
import picture6 from '../assets/picture6.png'
import yuva from '../assets/Screenshot 2026-02-16 at 4.22.26 PM.png'
import Kanyashree from '../assets/Kanyashree.png'

const images = [picture, picture3, picture4, picture5, picture6]

const Home = () => {
  const [current, setCurrent] = useState(0)


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])


  return (
    <>

      <div className='w-full h-full overflow-hidden  '>
        <img src={images[current]}
          alt="banner"
          className='w-full h-90 object-fill  transition-all duration-700' />
      </div>


      <div className='p-10 flex justify-center gap-20 '>

        <Link to="/about">
          {/* <div className=' w-80 bg-indigo-200 text-base rounded-2xl p-2 hover:animate-pulse'>

          <img
            src={yuva}
            alt='yuva prakalpa'
            className='w-full h-40 object-cover rounded-xl'
          />
         

          <p className='text-xl text-black font-semibold mt-4 text-center'>
            YUVA Sathi
          </p>

          <p className='text-sm text-gray-600 text-center mt-2'>
            Youth development initiative by Government of West Bengal.
          </p>

        </div> */}
          <div className="relative w-80 bg-yellow-50 text-base rounded-2xl p-2 overflow-hidden group cursor-pointer">

            {/* LEFT DOOR */}
            <div className="absolute top-0 left-0 h-full w-1/2 bg-indigo-600 
                  -translate-x-full 
                  group-hover:translate-x-0
                  transition-transform duration-700 ease-in-out z-10">
            </div>

            {/* RIGHT DOOR */}
            <div className="absolute top-0 right-0 h-full w-1/2 bg-indigo-600 
                  translate-x-full 
                  group-hover:translate-x-0
                  transition-transform duration-700 ease-in-out z-10">
            </div>

            {/* CONTENT */}
            <div className="relative z-20">

              <img
                src={yuva}
                alt='yuva prakalpa'
                className='w-full h-40 object-cover rounded-xl'
              />

              <p className='text-xl text-black font-semibold mt-4 text-center group-hover:text-white transition duration-500'>
                Banglar Yuva  Sathi
              </p>

              <p className='text-sm text-gray-600 text-center mt-2 group-hover:text-white transition duration-500'>
                Youth development initiative by Government of West Bengal.
              </p>

            </div>

          </div>

        </Link >


        <Link to="/Contact">
          <div className="relative w-80 bg-yellow-50 text-base rounded-2xl p-2 overflow-hidden group cursor-pointer">

            {/* LEFT DOOR */}
            <div className="absolute top-0 left-0 h-full w-1/2 bg-indigo-600 
                  -translate-x-full 
                  group-hover:translate-x-0
                  transition-transform duration-700 ease-in-out z-10">
            </div>

            {/* RIGHT DOOR */}
            <div className="absolute top-0 right-0 h-full w-1/2 bg-indigo-600 
                  translate-x-full 
                  group-hover:translate-x-0
                  transition-transform duration-700 ease-in-out z-10">
            </div>

            {/* CONTENT */}
            <div className="relative z-20">

              <img
                src={Kanyashree}
                alt='Kanyashree prakalpa'
                className='w-full h-40 object-fill rounded-xl'
              />

              <p className='text-xl text-black font-semibold mt-4 text-center group-hover:text-white transition duration-500'>
                Kanyashree prakalpa
              </p>

              <p className='text-sm text-gray-600 text-center mt-2 group-hover:text-white transition duration-500'>
                Kanyashree Prakalpa  initiative by Government of West Bengal.
              </p>

            </div>

          </div>

        </Link>


        <div className="relative w-80 bg-yellow-50 text-base rounded-2xl p-2 overflow-hidden group cursor-pointer">
         
          {/* LEFT DOOR */}
          <div className="absolute top-0 left-0 h-full w-1/2 bg-indigo-600 
                  -translate-x-full 
                  group-hover:translate-x-0
                  transition-transform duration-700 ease-in-out z-10">
          </div>

          {/* RIGHT DOOR */}
          <div className="absolute top-0 right-0 h-full w-1/2 bg-indigo-600 
                  translate-x-full 
                  group-hover:translate-x-0
                  transition-transform duration-700 ease-in-out z-10">
          </div>

          {/* CONTENT */}
          <div className="relative z-20">

            <img
              src={yuva}
              alt='yuva prakalpa'
              className='w-full h-40 object-cover rounded-xl'
            />

            <p className='text-xl text-black font-semibold mt-4 text-center group-hover:text-white transition duration-500'>
              YUVA Sathi
            </p>

            <p className='text-sm text-gray-600 text-center mt-2 group-hover:text-white transition duration-500'>
              Youth development initiative by Government of West Bengal.
            </p>

          </div>

        </div>

      </div>

    </>


  )
}

export default Home
