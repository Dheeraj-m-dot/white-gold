 import React from 'react'
 
 const App = () => {
  const pagescroll = (elem)=>{
    console.log( "speed: " + elem.deltaY)
  }
   return (
     <div onWheel={(elem)=>{
        pagescroll(elem)
     }}>
       <div className="page1"></div>
       <div className="page2"></div>
       <div className="page3"></div>
     </div>
   )
 }
 
 export default App