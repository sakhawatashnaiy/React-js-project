import React from 'react'

function Navbar() {
  return (
   <div className='flex justify-between p-3 bg-blue-400 max-w-7xl mx-auto '> 
   <div className='text-2xl font-medium'>
       <h2>My logo</h2>
   </div>
    <div className=' flex m-2 font-medium text-2xl gap-5' > 
          <a href="#">Home</a> 
          <a href="#">About us</a> 
          <a href="#">Contact</a> 
          <a href="#">Service</a> 
    </div>

    </div>
  )
}

export default Navbar