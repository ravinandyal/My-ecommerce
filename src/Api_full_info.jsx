import { useLocation } from 'react-router-dom';
import { useState } from 'react';

function Api_full_info(props) {

   console.log(props)

  const location = useLocation();
  const product = location.state;  
  var [message,setmessage] = useState('')


  
  return (
      <>
        
        
      <div className="product-details">
{message&&<div className="success">{message}</div>}
    <h1>Product Details</h1>
      <img src={product.image} width="150" />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>Price: ₹{(product.price * 93).toFixed(2)}</h3>
      <h3>Rating: {product.rating.rate}</h3>

      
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
      
     
    </div>
      </>
  );
}

export default Api_full_info;
