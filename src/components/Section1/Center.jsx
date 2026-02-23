import React from 'react'
import LeftText from './LeftText'
import RightText from './RightText'

const Center = () => {

  return (
    <div className='py-10 flex items-center gap-7 h-[90vh] px-12 '>
      <LeftText />
      <RightText />
    </div>
  )
}

export default Center
