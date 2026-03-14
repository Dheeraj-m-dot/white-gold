 import React from 'react'
 
 const App = () => {
    const submitted = (e)=>{
      e.preventDefault()
      console.log("submitted")
    }
   
  
   return (
     <div>
      <form onSubmit={(e)=>{
        submitted(e)
      }}>
       
        <input type='text' placeholder='entr the name'></input>
        <button>submit</button>
      </form>
     </div>
   )
 }
 
 export default App