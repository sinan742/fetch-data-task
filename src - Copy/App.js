
import './App.css';
import { useEffect, useState } from 'react';

function App() {

  const [quotes,setQuoats]=useState([])

  useEffect(()=>{

    fetch("https://dummyjson.com/quotes")
    .then((res)=>res.json())
    .then((data)=>{
      setQuoats(data.quotes.slice(0,10))
      console.log(data)
    })
    
  },[])
  

  return (
    <div style={{backgroundColor:'black',color:'white'}}>

      {quotes.map((quoat)=>(

        <h1  key={quoat.id}> <ul> <li>"{quoat.quote}" -{quoat.author}</li></ul></h1>
          
      ))}

    </div>
  )

}
   
export default App;
