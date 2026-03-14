//  import React from 'react'
 
//  const App = () => {
//   let a = 10;
//   console.log(a);
//    return (
//     <> 
//    <h1>the value of a {a}</h1>
//    <button onClickCapture={()=>{
//     a=20;
//     console.log(a);
//    }}>Click me</button>
//    </>
//    )
//  }
 
//  export default App


// by using this method a will not update in the UI because we are not using state to update the value of a and react will not re-render the component when we change the value of a because it is not a state variable. so we need to use useState hook to update the value of a and re-render the component when we change the value of a.

// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   const [num, setNum] = useState(10);
//   console.log(num);
//   return (
//     <div>
//       <h1>the value of num is {num}</h1>
//       <button onClick={()=>{
//         setNum(20)
//       }}>Click me</button>
//     </div>
//   )
// }

// export default App


// import React from 'react'
 
// import { useState } from 'react'

// const App = () => {
//   const [num, setNum] = useState(0);
   
//   return (
//     <div>
//       <h1>{num}</h1>
//       <button className="p1"onClick={()=>{
//         setNum(num+1)
//       }}>increase</button>
//       <button className="p1" onClick={()=>{
//         setNum(num-1)
//       }}>decrease</button>
//     </div>
//   )
// }

// export default App



// advance usestates

import React, { useState } from 'react'


const App = () => {
// const [num, SetNum] = useState({user:'dheerj',age:'20'})
const [num,  setNum] = useState(10)
const btnclicked=()=>{
// const newNum = {...num}
//  newNum.user='aman'
// SetNum(newNum)
 

//it is anothet method to update the value
// SetNum(prev=>({...prev,age:50}))

//batch uPDATE

setNum(prev=>(prev+1))
setNum(prev=>(prev+1))
setNum(prev=>(prev+1))

}
  return (
    <div>
      <h1>the name of the user is {num}</h1>
 <button onClick={btnclicked}>click me</button>
    </div>
  )
}

export default App