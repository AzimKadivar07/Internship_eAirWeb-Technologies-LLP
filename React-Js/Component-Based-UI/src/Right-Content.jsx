import React from 'react'

const RightContentf = () => {
  return (
    <div className='w-1/2 flex justify-center'>
      <div className='relative w-100 h-64 bg-[#C9DFEA] rounded-3xl'>
        <img
          src="./Assets/person.png"
          alt="Person"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-85 max-w-none"
        />
      </div>
    </div>
  )
}

export default RightContentf