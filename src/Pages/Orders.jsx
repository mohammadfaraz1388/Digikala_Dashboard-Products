import React from 'react'

function Orders() {
  return (
    <div>
      <div className='flex items-center justify-between'>
      <h1 className='font-bold text-2xl border-b-2 w-44 border-red-500'>تاریخچه سفارشات</h1>
      <span className='flex items-center text-blue-500 text-sm'>
        مشاهده همه
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 mr-1">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </span>
      </div>
      <div className='mt-10'>
        <ul className='flex gap-x-5 text-gray-500'>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>جاری</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>تحویل شده</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>مرجوع شده</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>لغو شده</li>
        </ul>
      </div>
    </div>
  )
}

export default Orders
