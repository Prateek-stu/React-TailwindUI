import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full h-20 flex items-center justify-between p-10'>
      <h1 className='text-xl tex'>Drull</h1>
      <div className='flex items-center justify-around gap-9'>
        <h5>USDBloom</h5>
        <h5>Business</h5>
        <h5>Inventory</h5>
        <h5>Developers</h5>
        <h5>Join US</h5>
      </div>
      <button className='px-7 py-2 bg-blue-950 text-white rounded-2xl'>Launch Beta</button>
    </div>
  )
}

export default Navbar
