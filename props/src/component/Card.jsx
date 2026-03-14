import React from 'react'

const Card = (props) => {
    
  return (
     
    <div>
      <div className="Card">
  <img src= {props.img} alt="Placeholder Image"></img>
   <h1>{props.intro}</h1>
   <p>{props.tag}</p>
  <button>Click Me</button>
 </div>
 </div>
  )
}

export default Card