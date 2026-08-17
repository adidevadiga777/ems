import React from 'react'

const Tasklist = () => {
  return (
    <div id='tasklist' className='h-[53%] overflow-auto flex item-center justify-start gap-5 flex-nowrap w-full mt-10'>
      <div className='shrink-0 h-full w-75 p-5 bg-red-400 rounded-xl'>
        <div className='flex justify-between mt-5 '>
          <h3 className='bg-red-600 px-4 py-1 rounded'>High</h3>
          <h4>20 feb 2024</h4>
        </div>
        <h2 className='mt-15 text-2xl font-semibold'>Make a youtube video</h2> 
        <p className='text-m mt-4'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit facere nesciunt cumque incidunt eaque saepe beatae natus earum repudiandae similique.
        </p>
      </div>
    </div>
  )
}

export default Tasklist
