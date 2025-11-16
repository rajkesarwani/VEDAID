import React from 'react'
import forest from "../../assets/vedio/forest.mp4"

export default function Video() {
  return (
    <div className='flex-col  '>
      <div className='h-full w-full fixed'>
  <video muted autoPlay loop className='h-full w-full object-cover' src={forest}/>
 </div>

    </div>
 
  )
}
