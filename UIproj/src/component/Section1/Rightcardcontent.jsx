import React from 'react'

const Rightcardcontent = (Props) => {
  return (
       <div className='top-0 left-0 h-full w-full absolute  p-10  flex flex-col justify-between '>
        <h2 className='bg-white  h-10 w-10 text-xl font-semibold rounded-full flex justify-center items-center'>{ Props.id+1}</h2>
        <div>
            <p className='text-xl leading-relaxed text-white mb-10'>
                {Props.intro}
            </p>
            <div className='flex'>
                <button  style={{ backgroundColor: Props.color }} className='text-white rounded-full font-medium px-8 py-3'>{Props.tag}</button>
                <button style={{ backgroundColor: Props.color }} className='  text-white rounded-full font-medium px-4 py-3 ml-5'><i className="ri-arrow-right-fill"></i></button>
            </div>

        </div>
     </div>
  )
}

export default Rightcardcontent