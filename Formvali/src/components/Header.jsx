import React from 'react'
import Image from '../assets/Image1.jpeg'
const Header = () => {
  return (
    <div className='flex justify-center items-center flex-col'>
          <img src={Image} alt="smit-image" />
          <h1 className='text-3xl mb-5 font-bold'>Smit-Registration Form</h1>
    </div>
  )
}

export default Header