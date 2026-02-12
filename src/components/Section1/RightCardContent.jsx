import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full flex flex-col justify-between w-full p-6 '>
        <h2 className='bg-white h-10 w-10 rounded-full justify-center flex items-center text-1xl'>{props.id+1}</h2>
        <div>
            <p className=' text-shadow-2xs  leading-normal text-white mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae quos perspiciatis odio aspernatur, iste consectetur?
            </p>
        
        <div className='flex justify-between'>
            <button style={{backgroundColor:props.color}} className = 'text-white font-medium px-8 py-2 rounded-full'> {props.tag}</button>

            <button className='bg-blue-700 text-white font-medium px-3 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
        </div>
        </div>
      </div>
  )
}

export default RightCardContent
