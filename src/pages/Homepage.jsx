import React from 'react'
import Video from '../components/Homepage/Video.jsx';
import Loginsign from '../components/Homepage/loginsign.jsx';


export default function Homepage() {
  return (
    <div >
      <div className='h-screen w-screen fixed'>
        <Video/>
      </div>
      <div className='h-screen w-screeen relative pt-[21rem] opacity-50'>
        <Loginsign/>

      </div>
      
    
    
    
  
    
    </div>

  )
} 
