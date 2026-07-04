import React from 'react'

const Footer = () => {
  return (
    <div className='h-150 w-full px-5 py-3 flex items-center justify-between'>
      <div className='p-10  h-full w-xl'>
            <h1 className='text-7xl font-normal mb-15'>Use Cases</h1>
            <p className='text-xl '>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi sint, beatae voluptate aperiam eum maxime illum vel repellendus voluptatem architecto.</p>
      </div>
      <div className='p-10 bg-[url(https://images.unsplash.com/flagged/photo-1575597255483-55f2afb6f42c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] bg-cover bg-center rounded-2xl h-full w-2xl'>
            <h1 className='text-7xl font-normal mb-15'>Business</h1>
            <p className='text-xl '>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi sint, beatae voluptate aperiam eum maxime illum vel repellendus voluptatem architecto.</p>

            <div className='flex items-center justify-around w-40'>
                <i className="ri-arrow-right-line text-2xl text-gray-800 my-5"></i>
                <h2 className='text-gray-800 text-xl'>Learn More</h2>
            </div>
      </div>
    </div>
  )
}

export default Footer
