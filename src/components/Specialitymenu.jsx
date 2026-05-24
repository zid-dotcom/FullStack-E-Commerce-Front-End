import React from 'react'
import { specialityData } from '../assets/data'
import { Link } from 'react-router-dom'

function Specialitymenu() {
  return (
    <div className='flex flex-wrap justify-center gap-6 sm:gap-10 mt-5'>
      {
        specialityData.map((item, index) => (
          <Link key={index} to={`/products/${item.category}`}>
            <img className='w-20 rounded-full h-20 hover:translate-y-2 transition-all duration-200 ' src={item.image} alt="" />
            <p className='text-center mt-2 text-gray-500'>{item.category}</p>


          </Link>

        ))
      }

    </div>
  )
}

export default Specialitymenu
