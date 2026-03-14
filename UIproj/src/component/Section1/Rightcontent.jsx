 import React from 'react'
import Rightcard from './Rightcard'
 
 const Rightcontent = (Props) => {
   return (
    <div id = "right" className='h-full rounded-4xl  overflow-x-auto flex gap-10 p-6 w-4/7 mr-0'>
      
{ 
  Props.User.map(function(elem,idx){
    return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag} intro={elem.intro} color={elem.color}/>;
  })
}      </div>
     )}
 export default Rightcontent