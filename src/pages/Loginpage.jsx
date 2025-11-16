import React from 'react'
import Video from '../components/Homepage/Video'
import Login from '../components/Login/Login.jsx'


export default function Loginpage() {
  return (
      <div >
        <div className='h-screen w-screen fixed'>
                <Video/>
              </div>
              <div className='h-screen w-screnn relative mx-[35rem] pt-[7rem]'>
                <Login/>

              </div>
       
        
       </div>
  )
}
