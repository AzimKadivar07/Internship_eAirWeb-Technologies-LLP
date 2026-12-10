import React from 'react'
import LeftContentf from './Left-Content'
import RightContentf from './Right-Content'

const PageContentf = () => {
  return (
    <div className='flex items-center justify-between px-10 py-20'>
      <LeftContentf />
      <RightContentf />
    </div>
  )
}

export default PageContentf