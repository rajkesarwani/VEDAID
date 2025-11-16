import React from 'react'
import Video from '../components/Homepage/Video';
import Signup from '../components/signpage/signup';

export default function Signuppage() {
  return (
    <div>
        <div >
                <div className='h-screen w-screen fixed'>
                        <Video/>
                      </div>
                      <div className='h-screen w-screnn relative mx-[35rem] pt-[7rem]'>
                                      <Signup/>
                      
                                    </div>
                      
               
                
               </div>

    </div>
  )
}
