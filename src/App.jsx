import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Homepage from './pages/Homepage.jsx';
import Loginpage from './pages/Loginpage.jsx';
import Signuppage from './pages/Signuppage.jsx';


export default function App() {
  return (
   
   <Routes>
     <Route path='/signuppage' element={<Signuppage/>}/>
     <Route path='/loginpage' element={<Loginpage/>}/>
    <Route path='/' element={<Homepage/>}/>
   </Routes>
   
  )
}



