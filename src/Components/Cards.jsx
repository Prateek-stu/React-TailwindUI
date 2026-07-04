import React from 'react'

const Cards = () => {
  return (
    <div className='h-70 w-full px-5 py-3 flex items-center justify-between'>
    <div className='w-160 h-full bg-[url(https://images.pexels.com/photos/11513048/pexels-photo-11513048.jpeg)] bg-cover bg-center px-10 py-5 flex items-left justify-between column flex-col rounded-2xl'>
        <h1 className='text-2xl font-medium '>Capital that Grows</h1>
        <p className='text-md w-120'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima vero amet iste laboriosam voluptatibus incidunt reprehenderit id sit nisi totam, voluptatem odio? </p>
    </div>
    <div className='w-90 bg-blue-950 h-full px-10 py-5 flex items-left justify-between column flex-col rounded-2xl text-white'>
        <h1 className='text-2xl font-medium '>Always Liquid        <br/> Always Stable</h1>
        <p className='text-md w-70'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem voluptatibus itaque laborum laudantium esse quaerat.</p>
    </div>
    <div className='w-90 bg-blue-950 h-full px-10 py-5 flex items-left justify-between column flex-col rounded-2xl text-white'>
        <h1 className='text-2xl font-medium '>100% <br/>hands-free</h1>
         <p className='text-md w-70'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem voluptatibus itaque laborum laudantium esse quaerat.</p>
    </div>
    </div>
  )
}

export default Cards
