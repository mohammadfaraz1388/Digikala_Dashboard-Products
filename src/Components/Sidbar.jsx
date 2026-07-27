import React from 'react'
import { Link , Outlet } from 'react-router-dom'

function Sidbar() {
  return (
    <div className='flex p-10 gap-x-3'>
      <div className='flex flex-col gap-y-5 border border-gray-400 rounded-xl p-4 w-1/4'>
        <div className='flex items-center justify-between'>
            <div>
            <h2 className='font-medium text-2xl'>محمد فراز امدادی</h2>
            <span className='text-gray-500 text-sm'>09374802514</span>
            </div>
            ✏
        </div>
        <div className='flex flex-col gap-y-2'>
            <div className='flex items-center justify-between'>
              <h3 className='text-xl'>طلا و نقره دیجیتال</h3>
              <span className='text-xs'>
                - ریال
              </span>
            </div>
            <span className='flex items-center text-blue-500 text-sm'>
              خرید و فروش
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 mr-1">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </span>
        </div>
        <div className='flex flex-col gap-y-2'>
            <div className='flex items-center justify-between'>
              <h3 className='text-xl'>کیف پول</h3>
              <span className='text-xs'>
                0 تومان
              </span>
            </div>
            <span className='flex items-center text-blue-500 text-sm'>
              افزایش موجودی
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 mr-1">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </span>
        </div>
        <div className='flex flex-col gap-y-2'>
            <div className='flex items-center justify-between'>
              <h3 className='text-xl'>دیجی کوین</h3>
              <span className='text-xs'>
                0 تومان
              </span>
            </div>
            <span className='flex items-center text-blue-500 text-sm'>
              مشاهده ماموریت ها
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 mr-1">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </span>
        </div>
        <div className='flex flex-col gap-y-3'>
        <hr className='text-gray-300'/>
        <Link to="Summart_of_Acrivities">خلاصه فعالیت ها</Link>
        <hr className='text-gray-300'/>
        <Link to="plus">پلاس</Link>
        <hr className='text-gray-300'/>
        <Link to="orders">سفارش ها</Link>
        <hr className='text-gray-300'/>
        <Link to="my_list">لیست های من</Link>
        <hr className='text-gray-300'/>
        <Link to="views_and_questions">دیدگاه و پرسش ها</Link>
        <hr className='text-gray-300'/>
        <Link to="products">محصولات</Link>
        <hr className='text-gray-300'/>
        <Link to="wallet">کیف پول</Link>
        </div>
      </div>
      <div className='w-3/4 border border-gray-500 p-4 rounded-2xl'>
        <Outlet />
      </div>
    </div>
  )
}

export default Sidbar
