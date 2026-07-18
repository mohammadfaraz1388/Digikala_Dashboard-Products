import React from 'react'
import Logo from "../assets/Logos/Digikala_Logo.svg"
import Notifications from "../assets/Logos/Notification.png"
import User from "../assets/Logos/User.png"
import ShoppingCart from "../assets/Logos/Shopping-cart.png"

function Navbar() {
  return (
    <div className='p-5'>
      <div className='flex'>
        <div className='w-1/2 flex gap-x-8'>
        <a href="#">
        <img src={Logo} alt="Digikala_Logo" className='w-52 mt-2 animate-bounce'/>
        </a>
        <input type="search" className='w-96 p-3 bg-gray-100 rounded-xl text-sm focus:outline-0' placeholder='🔍  جستجو' />
        </div>
        <div className='flex justify-end items-center w-1/2 gap-x-6'>
        <a href="">
          <img src={Notifications} alt="Notifications" />
        </a>  
        <a href="">
          <img src={User} alt="User" />
        </a>
        <span className='text-gray-200'>
          |
        </span>
        <a href="">
          <img src={ShoppingCart} alt="ShoppingCart" />
        </a>
        </div>
      </div>
      <div className='mt-7 flex justify-between'>
        <ul className='flex justify-around w-3/5 text-sm text-gray-500 font-light'>
          <li className='text-black flex items-center justify-center gap-x-1 hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
            دسته بندی کالا ها
          </li>
          <span className='text-gray-200'>
          |
          </span>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>شگفت انگیزها</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>سوپر مارکت</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>طلا و نقره دیجیتال</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>پرفروش ترین ها</li>
          <span className='text-gray-200'>
          |
          </span>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>سوالی دارید؟</li>
          <li className='hover:border-b-2 hover:border-red-500 transition-all cursor-pointer'>در دیجی کالا بفروشید!</li>
        </ul>
        <span className='w-2/5 text-sm text-gray-500 flex justify-end items-center gap-x-1 cursor-pointer'>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
           تحویل به شهریار،شهرک وایین،بلوار امام خمینی، نرسیده...
        </span>
      </div>
      <hr className='mt-5 text-gray-200' />
    </div>
  )
}

export default Navbar
