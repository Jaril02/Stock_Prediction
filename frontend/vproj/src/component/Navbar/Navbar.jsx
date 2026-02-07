import React from 'react'
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  return(
    <div className="bg-gray-700 justify-between flex  text-white">
       <div id='logo' className=' w-[70px] flex justify-center items-center mx-7 '> 
          <img src="logo1.png" alt="logo" /><div className='font-montserrat font-bold text-2xl '>EXPO</div>
        </div>
        <div id='links' className='p-5 '>
          <ul className='flex gap-4'>
            <li>
              <link rel="stylesheet" href="" />
              </li>
            <li>Category</li>
            <li>Product</li>
            <li>Contact</li>
            </ul>
        </div> 
            <div className='flex gap-3 p-3'>
              <input type="text" placeholder='search' class="placeholder-gray-500 text-black " className='h-[40px] p-4'/>
              <div className='text-3xl p-2'> <FaShoppingCart /> </div>
            </div>
          
    </div>
  )
}

export default Navbar