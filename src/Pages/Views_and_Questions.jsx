import React from 'react'

function Views_and_Questions() {
  return (
    <div>
      <div>
      <h1 className='font-bold text-2xl border-b-2 w-53 border-red-500'>دیدگاه ها و پرسش ها</h1>
      </div>
      <div className='mt-10'>
        <ul className='flex gap-x-5 text-gray-500'>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>در انتظار دیدگاه</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>دیدگاه های من</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>پرسش های من</li>
        </ul>
      </div>
    </div>
  )
}

export default Views_and_Questions
