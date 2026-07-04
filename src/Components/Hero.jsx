import React from 'react'
function Hero () {
  return (
    <div className='px-5 '>
      <div className="rounded-2xl px-6 h-155 w-full bg-[url('https://images.unsplash.com/photo-1747843968812-13d02450b34e?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center flex items-center justify-center">
        <div className=" h-50 w-150 ">
            <h1 className='text-4xl w-full  text font-bold text-center my-5'>Where Money Grows</h1>
        <p className="text-xl w-150 text-center font-normal">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas suscipit fuga laboriosam dolores veritatis possimus officiis rem iusto alias a modi aperiam nihil, aliquam placeat ea maxime fugit explicabo reiciendis?</p>
        <div className='text-center my-5'>
            <button className='bg-blue-950 px-30 text-xl text-white py-2 rounded-xl text-center'>Try Now</button>
        </div>
        </div>
      </div>
    </div>
  )
}
export default Hero
