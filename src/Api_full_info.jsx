import { useParams } from 'react-router-dom';
import { useState,useEffect } from 'react';

function Api_full_info(props) {

   console.log(props)

  var params = useParams()
  console.log(params.id)
  
  var [product,setproduct] = useState(null)
  var [message,setmessage] = useState('')


useEffect(()=>{
  async function cartcall(){
     var result = await fetch(`https://fakestoreapi.com/products/${params.id}`)
     var result2 = await result.json()
     setproduct(result2)
  }
   cartcall()
   
     
},[params.id])

  
  
  return (
      <>
        { 
       product !== null ?
      
      <div className="product-details">
{message&&<div className="success">{message}</div>}
    <h1>Product Details</h1>
      <img src={product.image} width="150" />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>Price: ₹{(product.price * 93).toFixed(2)}</h3>
      <h1>Rating:{product.rating.rate}</h1>
        

            
     <button onClick={()=>{    
          var r = props.cart.find((x) => x.id === product.id);
            if (r == undefined) {
                props.setcart([...props.cart,{...product, quantity:1,amount:0}])
                
            }
        setmessage('Added to Cart')
        setTimeout(()=>{
         setmessage('')
          },1000)
       }}>Add Cart</button>
      
     
    </div> : <h2>Loading...</h2> 
    }
      </>
  );
  
}

export default Api_full_info;
