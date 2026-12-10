import React from 'react'

const Navbarf = () => {
  return (
    <div className='flex items-center justify-between pl-5 pr-5  m-0 bg-[#b9ced9]'>
      <div>  <img src="https://logowik.com/content/uploads/images/portfolio5182.logowik.com.webp" alt="logo" className='w-30 h-20 m-2 rounded-xl'/> </div>
  <div>
  <nav className='flex gap-10'>
  <a href="#" className='hover:text-blue-600 font-bold'>Home</a> 
  <a href="#" className='hover:text-blue-600 font-bold' >Portfolio</a> 
  <a href="#" className='hover:text-blue-600 font-bold'>About Me</a> 
  <a href="#" className='hover:text-blue-600 font-bold'>Skills</a>
</nav>
</div> 

<div>
 <button className='bg-blue-600 text-white px-4 py-2 rounded cursor-pointer'>Contact Me</button>
 </div>

    </div>
  )
}

export default Navbarf