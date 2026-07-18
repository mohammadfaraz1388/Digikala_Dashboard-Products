import React from 'react'

function My_lists() {
  return (
    <div>
      <div>
      <h1 className='font-bold text-2xl border-b-2 w-22 border-red-500'>لیست ها</h1>
      </div>
      <div className='mt-10'>
        <ul className='flex gap-x-5 text-gray-500'>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>لیست علاقه مندی ها</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>لیست های دیگر</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>اطلاع رسانی ها</li>
        </ul>
      </div>
    </div>
  )
}

export default My_lists
