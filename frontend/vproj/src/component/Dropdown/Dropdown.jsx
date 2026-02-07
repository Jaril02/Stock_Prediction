import React, { useState } from 'react'
import (useState)
const Dropdown = () => {
    const[open,setOpen]= useState(false)
    const[language,setLanguage]= useState("English")

    const languages = ["English", "Spanish", "French", "German", "Chinese","Hindi","Malayalam"];

  return (
    <div>
        <div>
        {/* Button */}
        <button onClick={()=>setOpen(!open)}
        className='flex gap-1 justify-center'
        >{language}</button>
        </div>
        <div>
            {/* Dropdown */}
            {open && (
               <div className=' '>
            {languages.map((lang)=>(
                <botton
                key={lang}
                onClick={()=>{
                setLanguage(lang)
                setOpen(false);
                }}
                className='flex justify-items-center'>
                {lang}</botton>
            ))}
        </div>
            )}
        </div>
    </div>
  )
}

export default Dropdown