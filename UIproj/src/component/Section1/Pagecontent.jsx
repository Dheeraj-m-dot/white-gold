import React from 'react'
 import Leftcontent from './Leftcontent'
 import Rightcontent from './Rightcontent'

const pagecontent = (Props) => {
  
  return (
    <div className=' pb-16 pt-6 h-[90vh] flex items-center justify-between px-18'> 
 
      <Leftcontent/>
      <Rightcontent User={Props.User}/>
    </div>
  )
}

export default pagecontent