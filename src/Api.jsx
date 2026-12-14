import {useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom';


function Fetch(props){

var [a,b] = useState([])
var [filter_result,filter] = useState([])

  var navigate = useNavigate()
 



  // api call
useEffect(()=>{
  async function p(){
var p2 = await fetch('https://fakestoreapi.com/products')
var p3 = await p2.json()
    
    b(p3)
  
  }
  p()
  },[])

  
   //Search 
useEffect(()=>{
  async function p2(){

var p = a.filter((v) => {
    return v.title.toLowerCase().includes(props.Search.toLowerCase())
  })

  filter(p)  

    console.log(p)
    
  }
  p2()
  },[props.Search,a])


  

 

  
   return(

     <> 
       
     <div id="api">
       {
        filter_result.map((v)=>{
          return (
            <>
          
           <div id="api2" key={v.id} onClick={()=>{
               navigate('/products', {state:v})
            }}>
           <img src={v.image}/>
            <div className="Name">Name:{v.title}.</div>
            <div>Ratings:{v.rating.rate}.</div>
            <div>Price:₹{(v.price*93).toFixed(2)}</div>
  
           </div>
          
            </>
          
          )
        })
       }
      </div>
    
     </>    
   )
}

export default Fetch