import 'react'
import { useState } from 'react'
import { IoMdArrowDropleftCircle,IoMdArrowDroprightCircle } from 'react-icons/io'
// import { slides } from '../../imgdata'

const Carousel = ({children:slides}) => {
  const [curr,setcurr]=useState(0);

  const prev=()=>{
    setcurr((c)=>(c=== 0 ? slides.length -1 : c -1));
  };

  const next=()=>{
    setcurr((c)=>(c=== slides.length -1 ? 0 : c+1));
  };
  

  return (
    <div className=' flex justify-center items-center w-full  '>
      <div className="w-[600px] h-[400px] overflow-hidden flex left-[40%] ">
      <div
        className='flex transition-transform duration-500 ease-out '  
        style={{transform:`translateX(-${curr *100}%)`}}>

        {slides.map((slides,index)=>(
          <div key = {index} className=' w-full h-[350px] flex-shrink-0 flex items-center justify-center '> {slides} </div>
        ))}
      </div>
      </div>
      <div>
        <button onClick={prev} className='absolute left-5 text-3xl bg-white/70 rounded-full'><IoMdArrowDropleftCircle /></button>
        <button onClick={next} className='absolute right-5 text-3xl bg-white/70 rounded-full'><IoMdArrowDroprightCircle /></button>
      </div>
    </div>
  )
}

export default Carousel;