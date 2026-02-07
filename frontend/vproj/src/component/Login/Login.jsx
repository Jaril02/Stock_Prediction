import React from 'react'
import Forgetpage from './forgetpage.jsx'
const Login = () => {
    const [isLoginMode,setisLoginMode]=React.useState(true);
    return (
    <div className='flex justify-center bg-purple-800 w-full h-screen items-center '>
    <div className=' w-[390px] bg-gray-100 rounded-2xl p-9 shadow-xl  '>
      
        <div className='justify-center flex mb-4 text-xl font-bold'>
            <h2>{isLoginMode ? "Login" : "Register"}</h2>
        </div>
        <div className='relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden'>
            <button onClick={()=>setisLoginMode(true)} className={` w-1/2 text-lg font-medium transition-all z-10   ${isLoginMode ? " text-white ":"text-purple-700 "}`}>Login</button>
            <button onClick={()=>setisLoginMode(false)} className={` w-1/2 text-lg font-medium transition-all z-10  ${!isLoginMode ? " text-white ":"text-purple-700"}`}>Sign up</button>
            <div className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-purple-700 via-purple-600 to-fuchsia-100 transition-all ${isLoginMode ? "left-0" : "left-1/2"}` }></div>
        </div>
        {/* Login */}
        <div>
            <form className='space-y-5'>
                <div className='flex '>
                {!isLoginMode && (
                    <input type="text" placeholder='Name' required 
                    className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-purple-500 placeholder-purple-600 text-sm"/>
                )}
                </div>
                {/* Shared info */}
                <div>
                <div className='flex flex-col gap-3'>
                <input type="text" placeholder='l_user' required 
                className= 'w-full p-3 border-gray-300 border-b-2 outline-none focus:border-purple-500 placeholder-purple-600'/>
                <input type="password" placeholder="l_pass" required 
                className='p-3 border-b-2 outline-none focus:border-purple-500 placeholder-purple-600 text-sm' 
                />
                
                {/* Sign Up */}
                {!isLoginMode && (
                    <input type="password" placeholder='Confirm Password' required
                    className='p-3 border-b-2 outline-none focus:border-purple-500 placeholder-purple-600 text-sm'
                    />)}
                </div>
                <div>
                    {isLoginMode && (
                        <div className='text-right mt-2 text-purple-600 text-sm'>
                           <a href="Forgetpage">Forget Password?</a>
                        </div>
                    )
                    }
                </div>
                <div className='flex flex-col items-center'>
                    <div className='bg-purple-200 w-fit m-4 p-3 rounded-lg text-purple-500 font-semibold '>
                        <button className='flex justify-items-center'>{isLoginMode ? "Login" : "Sign up"} </button>
                    </div>
                    <p>{isLoginMode ? "Don't have an account? " : "Already have an account?"}
                        <a href="#" onClick={()=> setisLoginMode(!isLoginMode)}>
                            {isLoginMode ? "Signup Now" : "Login"}
                        </a>
                    </p>
                    </div>
                </div>
            </form>
        </div>
    </div>

    </div>
  )
}

export default Login