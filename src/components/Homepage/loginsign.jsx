import React from 'react'
import {Link} from 'react-router-dom';

export default function Loginsign() {
  return (
    <div className='flex flex-row justify-center items-center'>
        <div className='border-2 px-14 h-44 rounded-full hover:border-green-300 hover:text-green-300  text-white text-center  m-5' >
            <Link  className='text-[5.6vw]'to='/loginpage'>Login</Link>
            
        </div>
        <div className='border-2 px-14 h-44 rounded-full hover:border-green-300 hover:text-green-300  text-white text-center m-5'>
             <Link className='text-[5.6vw]' to='signuppage'>Signup</Link>

        </div>
    </div>
  )
}
