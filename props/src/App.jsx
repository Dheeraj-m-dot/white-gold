 import React from 'react'
 import Card from './component/Card'
 
 const App = () => {
   return (
    <div className="parent"> 
  
 <Card user ='aman'  age = {19} img="pexels-cottonbro-5473950.jpg"/>
  <Card user ='karthik' age = {20}  img = "pexels-cottonbro-5473950.jpg"/>
  <Card user ='sumanth' age = {21} img = "pexels-cottonbro-5473950.jpg"/>
 
 </div>
   )
 }
 
 export default App