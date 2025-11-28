import React from 'react'

const Hero = () => {
  return (
    <div className=' overflow-hidden gap-6  flex flex-col justify-center items-center  w-screen h-screen'>
<div className='flex mt-30 text-center flex-col'>
    <h1 className='text-[10vw] md:text-[56px] md:leading-14 leading-[9vw] font-[font2]'>Neuron OS
        <br/>
Your Second Brain</h1>
</div>
<h1 className='font-[font1] text-center text-[18.5px] mt-3 text-[#8B8B8B]'>
    Neuron OS is an all-in-one Notion system that centralizes tasks,
<br/>
projects, notes, resources, and everything in between.
</h1>
<div className='flex mt-8 gap-5'>
    <button className='text-[3.7vw] sm:text-[18px] duration-200 hover:bg-[#E7E7E7] cursor-pointer outline-[#d8d5d5] outline-[0.5px] rounded-4xl md:pt-3 md:pb-3 md:pl-6 md:pr-6  sm:pl-6 sm:pr-6 sm:pt-3 sm:pb-3 pt-1 pb-1 pl-2 pr-2 font-[font1]'>See Features</button>
    <button className=' duration-200 cursor-pointer transition-all tran  hover:bg-[#333333]  text-[3.7vw] sm:text-[18px] outline-[#d8d5d5] outline-[0.5px] rounded-4xl  md:pt-3 md:pb-3 md:pl-6 md:pr-6  sm:pl-6 sm:pr-6 sm:pt-3 sm:pb-3 pt-3 pb-3 pl-2 pr-2 font-[font1] bg-[#121212] text-white'>Purchase Now</button>
</div>


<div className='flex flex-col  items-center justify-center'>

    <div className="rating mt-8">
  <input type="radio" disabled name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="1 star" defaultChecked />
  <input type="radio" disabled name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
  <input type="radio" disabled name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="3 star" defaultChecked />
  <input type="radio" disabled name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="4 star" defaultChecked />
  <input type="radio" disabled name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="5 star" defaultChecked/>
</div>
<h1  className='mt-4 font-[font1] text-[#8B8B8B]'>
    4.9/5 from 3,470 customers
</h1>
</div>


    </div>
  )
}

export default Hero