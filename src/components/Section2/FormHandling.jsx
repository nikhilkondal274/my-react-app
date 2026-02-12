import  { useEffect, useState } from 'react'
import axiox from 'axios'


const FormHandling = () => {

const [userData, setUserData] = useState([]);
const [index, setIndex] =useState(1);

const getData = async () =>{
const response = await axiox.get('https://picsum.photos/v2/list?page=2&limit=10');
setUserData(response.data);
console.log(response.data);

}

useEffect(function(){
  getData()
},[index])


let printData = <h3 className='text-xl font-bold'>No Image Found</h3>;

if(userData.length>0){
printData = userData.map(function(elem,idx){

    return (
   
    <div key={idx}>
    
      <a href={elem.url} target='_blank'>

    <img src={elem.download_url} alt='' className='w-48 h-48 object-cover rounded-lg'/>
    <p>{elem.author}</p>

    <span>{elem.id}</span>
    
    
    </a>
      
    
    </div>
    
    
    )
})
}



  return (
    <div className=" p-10 h-screen overflow-scroll bg-gray-900">
      <div> 
        <input type='text' placeholder='Search Image' className='px-10 py-4 bg-amber-50 rounded-lg w-[85%]'/>
        {/* <button onClick={getData} className='bg-green-700 ml-10  text-white px-10 py-4 rounded-xl font-semi-bold'>
            Get Images</button> */}
      </div>
      <div className='mt-8 font-bold h-screen flex flex-wrap gap-14 text-white '>{printData}</div>
      <div className='flex items-center justify-center gap-6 p-4'>
      <button className='bg-amber-600 text-black rounded font-semibold px-4 py-2'>Prev</button>
      <button className='bg-amber-600 text-black rounded px-4 py-2 font-semibold ' >Next</button>
      </div>
    </div>
    
      
    
    
    
    
  )
}

export default FormHandling
