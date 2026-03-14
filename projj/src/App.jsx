 import {useState} from 'react'
 
 const App = () => {

  const [Tittle, setTittle] = useState( '')
  const [detail, setdetail] = useState( '')
  const[task, settask] = useState([])
  const submit=(e)=>{
    e.preventDefault()
console.log(Tittle,detail)
 
const copytask = [...task]
copytask.push({Tittle,detail})
settask(copytask)
console.log(task)
 
 

 
setTittle('')
 
setdetail('')
  }
   const deleteNote=(index)=>{
  const copytask = [...task]
 copytask.splice(index,1)
 settask(copytask)
   }
  
 
   return (
     <div className='h-screen flex flex-col lg:flex-row   bg-black  text-white p-10'>
      
      <form onSubmit={(e)=>{
        submit(e)
      }}      className=' p-10 lg:w-1/2 flex flex-col gap-4 items-start   ' >
         <h1 className='flex w-50 text-3xl font-bold'>Add Notes</h1>
         
       
        <input type='text'
        placeholder='Write The Text'
        className='w-full px-5 border-2 py-2 font-medium outline-none  rounded'
        value={Tittle}
         onChange={(e)=>{
          // console.log(e.target.value)
         setTittle(e.target.value)
         }}
        
        
        />
     
     
     
       <textarea
       type='text' 
        placeholder='Write Notes'
        className='
       h-32 w-full px-5 border-2 py-2 font-medium outline-none rounded flex items-start flex-row'
       value={detail}
       onChange={(e)=>{
        setdetail(e.target.value)
       }}/>
 
        <button className='w-full outline-none rounded active:scale-95 bg-white text-black font-medium px-5 py-2'>Save Notes</button>
 
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 '>
      <h1 className='  ml-10 mt-12 text-3xl font-bold'> Recent Notes</h1>
       <div className='flex flex-wrap gap-5 mt-5  items-start justify-start overflow-auto  ml-5 h-full '>
  {task.map(function(elem,index){
    return  <div key={index} className=" flex justify-between flex-col  items-start h-52 w-40 rounded-xl text-black  bg-cover py-8 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
    <div>
            <h3 className='text-xl leading=tight font-bold'>{elem.Tittle}</h3>
      <p className='mt-2 font-medium text-sm leading-tight text-gray-500'>{elem.detail}</p>
    </div>
    <button onClick={( )=>{
      deleteNote(index)


    }}
    className='bg-red-400 cursor-pointer active:scale-95 text-white w-full py-1 text-xs  rounded font-bold'>Delete Note</button>
 
    </div>
  })}
           
        
        
       </div>
   
      </div>
  </div>
   )
 }
 
 export default App