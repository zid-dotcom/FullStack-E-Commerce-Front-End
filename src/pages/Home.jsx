import React, { useContext } from 'react'
import Hero from '../components/Hero'
import Specialitymenu from '../components/Specialitymenu'
import Topproducts from '../components/Topproducts'
import { AppContext } from '../context/Appcontext'

function Home() {
  const { userName, setuserName, token } = useContext(AppContext)
  return (



    <div>
      
{
  token&&

  <div className='flex justify-end  mt-5 mx-30'>
        <p className='text-2xl text-blue-500'>Hii <span className='text-gray-500' >{userName}</span></p>
      </div>
  }



      
      <Hero />
      <Specialitymenu />
      <Topproducts />

    </div>
  )
}

export default Home
