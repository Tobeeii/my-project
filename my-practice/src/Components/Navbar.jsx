import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-amber-950 text-white flex flex-wrap justify-between items-center py-3 px-11'>
      <h2 className='text-lg font-semibold'>Our Online Store</h2>
      <div className='flex flex-wrap justify-between items-center gap-4 text-xs '>
        <a href="">Home</a>
        <a href="">Arrivals</a>
        <a href="">Best Sellers</a>
        <a href="">Sale</a>
      </div>
    </div>
  )
}

export default Navbar
