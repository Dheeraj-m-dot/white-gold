 import React from 'react'
import { MoveUpRight } from 'lucide-react'
 import Herotext from './Herotext'
  import Arrow from './Arrow'


const Leftcontent = () => {
  return (
    <div className='h-full w-2/7 flex flex-col  justify-between py-5 px-3  '>
         <Herotext/>
         <Arrow/>
    </div>
  )
}

export default Leftcontent