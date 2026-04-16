import axios from 'axios';
import { useEffect, useState } from 'react';
import Card from './components/Card'
const App = ()=>{
  const [userData,setUserData] = useState([]);
  const [idx,setIdx]= useState(1);

  const getData=async()=>{

    const response= await axios.get(`https://picsum.photos/v2/list?page=${idx}&limit=30`)
    setUserData(response.data);
    
  }

  useEffect(function(){
    getData();
  },[idx])

  let printUserData =<h3 className='text-xs text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2   -translate-y-1/2'>Loading...</h3>;

  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return(
        <div key={idx}>
          <Card elem={elem}/>
        </div>  
      )
      
    })
  }

  return(
    <div  className="bg-black overflow-auto h-screen p-4 text-white">

        <div className='flex flex-wrap gap-2 h-auto'>{printUserData}</div>

        <div className='flex justify-center items-center gap-6 p-4'>
          <button
           className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
           onClick={()=>{
            setIdx(idx-1)
           }}>
            Prev</button>
            <h4>Page {idx}</h4>
          <button
           className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
           onClick={()=>{
            setIdx(idx+1)
           }}>Next</button>
        </div>
    </div>
  )
}
export default App;