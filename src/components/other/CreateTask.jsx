import React from 'react'

const CreateTask = () => {
  return (
   <div className='p-5 mt-7 rounded bg-[#1c1c1c]'>
            <form className='flex flex-wrap w-full item-start justify-between'>
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-m text-gray-300 mb-0.5'>Task Title</h3>
                        <input className='text-m text-white py-1 px-2 w-4/5 rounded outline-none bg-[#2a2a2a] border-[1px] border-gray-500 mb-4 placeholder:text-gray-400 ' type='text' placeholder='Make a UI design'/>
                    </div>
                    <div>
                        <h3 className='text-m text-gray-300 mb-0.5'>Date</h3>
                        <input className='text-m text-white py-1 px-2 w-4/5 rounded outline-none bg-[#2a2a2a] border-[1px] border-gray-500 mb-4 placeholder:text-gray-400 ' type='date'/>
                    </div>
                    <div>
                        <h3 className='text-m text-gray-300 mb-0.5'>Assign TO</h3>
                        <input className='text-m text-white py-1 px-2 w-4/5 rounded outline-none bg-[#2a2a2a] border-[1px] border-gray-500 mb-4 placeholder:text-gray-400 ' type='text' placeholder='employee name'/>
                    </div>
                    <div>
                        <h3 className='text-m text-gray-300 mb-0.5'>Category</h3>
                        <input className='text-m text-white py-1 px-2 w-4/5 rounded outline-none bg-[#2a2a2a] border-[1px] border-gray-500 mb-4 placeholder:text-gray-400 ' type='text' placeholder='design, dev, etc'/>
                    </div>
                </div>
                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-m text-gray-300 mb-0.5'>Description</h3>
                    <textarea className='w-full h-44 text-m text-white py-2 px-4 rounded outline-none bg-[#2a2a2a] border-[1px] border-gray-500 placeholder:text-gray-400' name='' id='' cols='30' rows='10'></textarea>
                    <button type='button' className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-m mt-4 w-full text-white font-medium'>Create Task</button>
                </div>
            </form>
        </div>
  )
}

export default CreateTask
