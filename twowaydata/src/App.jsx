  import React from 'react'
  import { useState } from 'react'
  
 const App = () => {
 const [Tittle, setTittle] = useState('')
    const submitted=(e)=>{
      e.preventDefault()
      console.log("submitted")
         setTittle('')
    }
   
    return (
      <div> 
        <form  onSubmit={(e)=>{
          submitted(e)
        }}
         
        >
          <input 
          value={Tittle}
          type='text' placeholder='enter name'
          onChange={(e)=>{
               setTittle(e.target.value)
               console.log(e.target.value)
          }}></input>
          <button>submit</button>
        </form>
      </div>
    )
  }
  
  export default App