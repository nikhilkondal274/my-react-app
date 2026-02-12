import React from 'react'
import RightCard from './RightCard'



const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-3/4 flex overflow-x-auto rounded-4xl gap-6 flex-nowrap p-5'>
      {props.users.map(function(elem,idx){

        return <RightCard key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag}/>

      })}
      
    </div>
    
    
  )
}

export default RightContent
