import React from 'react'

const Header = () => {
  return (
    <div className='flex item-end justify-between  text-white'>
      <h1 className='text-2xl font-medium'>Hello <br/>Aditya</h1>
      <button className='bg-red-500 px-5 py-2 rounded-2xl'>Log out</button>
    </div>
  )
}

export default Header
