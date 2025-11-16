import React from 'react'

export default function Signup() {
  return (
    <div className='flex flex-col justify-center items-center h-[30vw] w-[40vw] border-2 border-white/0 rounded-[2vw] hover:border-green-500 p-5 '>
        <div className="name">
             <label htmlFor="name" className='text-[2.5vw] text-white leading-8 m-5 opacity-25'>Name</label>
                <input  className='p-2 rounded-[0.75rem] border-1  mb-5 border-white opacity-25 text-white ml-[2rem]'type="text" id='Name' />

        </div>
        
            <div className="Usernumber">
                <label htmlFor="username" className='text-[2.5vw] text-white leading-8 m-5 opacity-25'>Username</label>
                <input  className='p-2 rounded-[0.75rem] border-1  mb-5 border-white opacity-25 text-white'type="text" id='username' />
            </div>
            <div className="age">
                 <label htmlFor="age" className='text-[2.5vw] text-white leading-8 m-5 opacity-25'>Age</label>
                <input  className='p-2 rounded-[0.75rem] border-1 mb-5 border-white opacity-25 text-white'type="number" id='age' />
            </div>
            <div className="sex">
                 <label htmlFor="Sex" className='text-[2.5vw] text-white leading-8 m-5 opacity-25'>Sex</label>
                <input  className='p-2 rounded-[0.75rem] border-1  mb-5 border-white opacity-25 text-white'type="text" id='Sex' />
            </div>
            <div className='phonenumber'>
                <label htmlFor="phonenumber" className='text-[2.5vw] text-white leading-8 m-5 opacity-25'>Mobile.no</label>
                <input  className='p-2 rounded-[0.75rem] border-1  mb-5 border-white opacity-25 text-white'type="number" id='phonenumber' />
            </div>
            <div className="password">
                <label htmlFor="password" className='text-[2.5vw] text-white leading-8 m-5 opacity-25'>Password</label>
                <input  className='p-2 rounded-[0.75rem] border-1  mb-5 border-white opacity-25 text-white'type="Password" id='password' />
            </div>
            <div>
              <button className='border-1 border-white/10 h-[3vw] w-[6vw] rounded-[0.75rem] hover:bg-white hover:text-black text-white opacity-50 mt-[4rem]'>submit</button>
            </div>
            
        
    </div>
  )
}
