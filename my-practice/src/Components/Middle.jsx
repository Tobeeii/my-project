import React from 'react'
import image from "../assets/image.jpg"

const Middle = () => {
  return (
    <div className='py-3 px-20 grid grid-cols-2 grid-rows-2 gap-2'>
      {/* 1st grid */}
      <div className='border pt-8 pb-4 px-5 flex flex-col justify-center items-center gap-6 flex-wrap'>
        <img src={image} alt="" />
        <div className='flex flex-col items-center gap-2'>
        <h1 className='font-semibold'>Product 1</h1>
        <p className='text-blue-600 text-sm font-semibold'>$19.99</p>
        <button className='bg-green-500 text-xs text-white rounded-md py-1 px-2'>Add to Cart</button>
        </div>
      </div>
       {/* end */}
      {/* 1st grid */}
      <div className='border pt-8 pb-4 px-5 flex flex-col justify-center items-center gap-6 flex-wrap'>
        <img src={image} alt="" />
        <div className='flex flex-col items-center gap-2'>
        <h1 className='font-semibold'>Product 2</h1>
        <p className='text-blue-600 text-sm font-semibold'>$21.99</p>
        <button className='bg-green-500 text-xs text-white rounded-md py-1 px-2'>Add to Cart</button>
        </div>
      </div>
       {/* end */}
      {/* 1st grid */}
      <div className='border pt-8 pb-4 px-5 flex flex-col justify-center items-center gap-6 flex-wrap'>
        <img src={image} alt="" />
        <div className='flex flex-col items-center gap-2'>
        <h1 className='font-semibold'>Product 3</h1>
        <p className='text-blue-600 text-sm font-semibold'>$24.99</p>
        <button className='bg-green-500 text-xs text-white rounded-md py-1 px-2'>Add to Cart</button>
        </div>
      </div>
       {/* end */}
      {/* 1st grid */}
      <div className='border pt-8 pb-4 px-5 flex flex-col justify-center items-center gap-6 flex-wrap'>
        <img src={image} alt="" />
        <div className='flex flex-col items-center gap-2'>
        <h1 className='font-semibold'>Product 4</h1>
        <p className='text-blue-600 text-sm font-semibold'>$9.99</p>
        <button className='bg-green-500 text-xs text-white rounded-md py-1 px-2'>Add to Cart</button>
        </div>
      </div>
       {/* end */}
      
    </div>
  )
}

export default Middle
