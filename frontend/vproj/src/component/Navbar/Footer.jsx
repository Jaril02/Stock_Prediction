import React from 'react'
import Dropdown from '../Dropdown/Dropdown'

const Footer = () => {
  return (
    <div >
        <div className='bg-gray-800 text-white p-4  absolute bottom-0 w-full'>
        
                <div className="font-extrabold text-2xl ">Expo</div> 
                
                <div className='flex items-center relative justify-center gap-[200px]'>
                    <ul>
                        <li>Career</li>
                        <li>Our Story</li>
                        <li>Track an Order</li>
                        <li>Privacy Policy</li>
                    </ul>
                    <ul>
                        <li>Facebook</li>
                        <li>Instagram</li>
                        <li>Twitter</li>
                        <li>LinkedIn</li>
                    </ul>
                </div>
                    <div className='absolute right-10 top-6'><div className='flex gap-2'>Language
                        <div className='bg-white text-gray-600 w-[100%] h-[3%] flex justify-center '>
                            <Dropdown/>
                            </div>
                            </div>
                            </div>
                <div className='flex items-center justify-center pt-8 text-xs'>Designed by Jaril Johnson</div>
            </div>
        </div>
  )
}

export default Footer