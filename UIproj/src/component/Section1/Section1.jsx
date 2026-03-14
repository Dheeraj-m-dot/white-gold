import React from 'react'
import Navbar from './Navbar'
import Pagecontent from './Pagecontent'
 

const Section1 = (Props) => {
  
  return (
    <div className="h-screen w-full"> 
    <Navbar/>
    <Pagecontent User={Props.User}/>
 
    </div>
  )
}

export default Section1