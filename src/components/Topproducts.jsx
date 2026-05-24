import React, { Profiler, useContext } from 'react'
import { AppContext } from '../context/Appcontext'
import { CartContext } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'


function Topproducts() {
  const navigate = useNavigate()
  const { products } = useContext(AppContext)
  const { addToCart } = useContext(CartContext)
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 m-5 mt-10'>
      {
        products.slice(0, 10).map((item, index) => (
          <div key={index} onClick={() => navigate(`/booking/${item._id}`)} className='border border-indigo-200 p-3 rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center bg-white'>
            <img className='w-full h-40 sm:h-48 object-cover rounded-md mb-2 bg-gray-50' src={item.image} alt="" />
            <div className='text-center mt-2'>

              <p>{item.brand}</p>
              <p>{item.price}</p>
              <button
                onClick={(e) => { e.stopPropagation(); addToCart(item._id) }}
                className="flex items-center gap-2 bg-indigo-500 text-white px-3 py-1.5 rounded mt-2 mx-auto hover:bg-indigo-600 transition"
              >
                <svg className='w-4 h-4' width="18" height="18" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Add
              </button>
            </div>


          </div>

        ))
      }

    </div>
  )
}

export default Topproducts
