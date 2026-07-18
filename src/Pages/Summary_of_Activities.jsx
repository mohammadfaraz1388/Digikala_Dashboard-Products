import React from 'react'
import Current_Orders from "../assets/Logos/Current_Orders.svg"
import Delivered_Orders from "../assets/Logos/Delivered_Orders.svg"
import Returned_Orders from "../assets/Logos/Returned_Orders.svg"

function Summary_of_Activities() {
  return (
    <div>
      <div className='flex items-center justify-between'>
      <h1 className='font-bold text-2xl border-b-2 w-40 border-red-500'>سفارش های من</h1>
      <span className='flex items-center text-blue-500 text-sm'>
        مشاهده همه
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 mr-1">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </span>
      </div>
      <div className='mt-10 flex'>
        <div className='w-1/3 flex gap-x-4 items-center'>
          <img src={Current_Orders} alt="Current_Orders" />
          <div className='flex flex-col justify-between gap-y-2'>
            <span>
              0 سفارس
            </span>
            <span className='text-sm text-gray-500'>
              جاری
            </span>
          </div>
        </div>
        <div className='w-1/3 flex gap-x-4 items-center'>
          <img src={Delivered_Orders} alt="Current_Orders" />
          <div className='flex flex-col justify-between gap-y-2'>
            <span>
              4 سفارس
            </span>
            <span className='text-sm text-gray-500'>
              تحویل شده
            </span>
          </div>
        </div>
        <div className='w-1/3 flex gap-x-4 items-center'>
          <img src={Returned_Orders} alt="Current_Orders" />
          <div className='flex flex-col justify-between gap-y-2'>
            <span>
              0 سفارس
            </span>
            <span className='text-sm text-gray-500'>
              مرجوع شده
            </span>
          </div>
        </div>
      </div>
      <div className='mt-20 flex items-center justify-between'>
        <h1 className='font-bold text-2xl border-b-2 w-44 border-red-500'>از لیست های شما</h1>
        <span className='flex items-center text-blue-500 text-sm'>
        مشاهده همه
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 mr-1">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </span>
      </div>
    </div>
  )
}

export default Summary_of_Activities
