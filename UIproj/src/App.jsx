 import React from 'react'
 import Section1 from './component/Section1/Section1'
 import Section2 from './component/Section1/Section2/Section2'
 
 const App = () => {
  const User = [
    {img:'https://images.unsplash.com/photo-1570717173024-ec8081c8f8e9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
     intro:'Alice Johnson',
     tag:' Manager',
     color:'blue',
    },
    {
      img:'https://images.unsplash.com/photo-1551434678-e076c223a692?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D',
    intro:'John Doe',
    tag:'Designer',
    color:'grey',
  },
   
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
    intro:'Jane Smith',
    tag:'Developer',
    color:'pink',
  }
  ]
   return (
    <div>
      <Section1 User={User}/>
      <Section2/>
    </div>
   )
 }
 
 export default App