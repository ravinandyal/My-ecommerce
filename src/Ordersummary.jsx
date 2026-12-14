import {useLocation} from 'react-router-dom'
import {useNavigate} from 'react-router-dom';


  

export function Ordersummary(props){

   const location = useLocation();
   const state = location.state
   const navigate2 = useNavigate()
  
  
   

   
  var total = props.cart.reduce((sum, v) => {
  return sum + (v.price * v.quantity);
  }, 0);

  

    return(
      <>
        <div className="order_page">

        <div className="order_place"> 
          <h1>Confirm Delivering to :</h1>
<p>Review your order details before placing your order.</p>
      <div>{state.name}</div>
      <div>{state.address1}</div>
      <div>{state.address2}</div>
      <div>{state.state1}</div>
      <div>{state.city}</div>
      <div>{state.pin}</div>
        </div>
        </div>

     
        <div className="products_summary">       
           <h1>Products :</h1>
         {props.cart.map((v)=>{
             return (
               <div className="items">
              <img src={v.image} width="60" /> 
                <div>
               <div>Name:{v.title}</div>
               <div>Quantity :{v.quantity}</div>
               </div>
                 </div>
             )
        })}
      <h2>Total:₹{(total*93).toFixed(2)}</h2>
      <button onClick={()=>{
   
  var x = JSON.parse(localStorage.getItem("product")) || [];
  var y = {
    cart: props.cart,
    state1: state
  };
    x.push(y);
          
  var str = JSON.stringify(x);
  localStorage.setItem("product", str);
  navigate2('/myorder')
              }}>Place Order</button>
      </div>
        
      </>
    )
}


