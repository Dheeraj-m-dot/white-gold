 import React from 'react'
 import 'remixicon/fonts/remixicon.css'
import Rightcardcontent from './Rightcardcontent'
 
 
 const Rightcard = (Props) => {
   return (
     <div className='h-full w-80 overflow-hidden relative rounded-4xl  shrink-0 ml-auto'>
        <img  className='h-full w-full  object-cover' src={Props.img} alt="Description" />
      <Rightcardcontent  id={Props.id} intro={Props.intro} tag={Props.tag} index={Props.index} color={Props.color}/>
     </div>
   )
 }
 
 export default Rightcard