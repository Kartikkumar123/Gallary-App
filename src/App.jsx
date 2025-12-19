import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from './components/Card'


const App = () => {

  const [userData, setUserData] = useState([])
  const [index,setIndex] = useState(1)

const getData = async()=>{
  const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
  setUserData(response.data)
  console.log(response.data); 
}
useEffect(()=>{
  getData()
},[index])
let printUserData = <h1 className='text-gray-200 text-2xl absolute top-1/2 left-1/2 -translate-x-1 -translate-y-1 font-semibold'>Loading...</h1>

if(userData.length>0){
  printUserData = userData.map((item,index)=>{
    return <div key={index} className='ms-2 '>
     <Card item={item}/>
    </div>
  }) 
}



  return (
    <div className='bg-black h-screen overflow-auto text-white'>
      <h1 className='font-bold text-3xl'>{index}</h1>
      {/* <button onClick={getData} className='bg-green-600 cursor-pointer px-4 py-3 text-white active:scale-90 rounded m-5'>Get Data</button> */}
       <div className='flex flex-wrap gap-8 '>
      {printUserData}
    </div>
    <div className='flex justify-center items-center p-4 gap-2 '>
      <button style={{opacity:index ==1?0.5:1}} onClick={()=>{if(index>1){
        setUserData([]) 
        setIndex(index-1)}}} className='bg-amber-400 text-black cursor-pointer rounded py-2 px-4 font-bold'>Prev</button>
        <h2>Page Index {index}</h2>
      <button onClick={()=>{setUserData([])
        setIndex(index+1)}} className='bg-amber-400 text-black cursor-pointer rounded py-2 px-4 font-bold'>Next</button>
    </div>
    </div>

   
  )
}

export default App