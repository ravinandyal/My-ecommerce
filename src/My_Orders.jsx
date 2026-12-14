import {useLocation} from 'react-router-dom'
import {useState,useEffect} from 'react'

function My_Orders(){

var x = localStorage.getItem("product") || []
var p = JSON.parse(x)

  
  var [a,b] = useState(p)
  
  
  function removeItem (index1){
 
   var cart1 = a.filter((v,index2)=>{
    return index1!==index2
     }) 
   console.log(cart1)
    
    if (cart1.length === 0) {
     var emty_message = []
     var emty_message2 = JSON.stringify(emty_message)
     localStorage.setItem("product", emty_message2)
     b(emty_message)
  }else{
      var x = cart1
      var y = JSON.stringify(x)
      localStorage.setItem("product",y)
      b(x)
     }
  }

  
return (
  <>
    {a.length>0 ? 
     a.map((v,index)=>{

    var total = v.cart.reduce((acc,item)=>{
    return acc + (item.price * item.quantity)
    },0);
       
        return (
          <div className="order_cart">
            
          <div className="delivery_cart">
            <h2>Delivering to:</h2>
            <div>{v.state1.name}</div>
            <div>{v.state1.address1}</div>
            <div>{v.state1.address2}</div>
            <div>{v.state1.state1}</div>
            <div>{v.state1.city}</div>
            <div>{v.state1.pin}</div>
           </div>

            {v.cart.map((item)=>{
              return (
                <div className="items">
                  <img src={item.image} width="60"/>

                  <div>Name: {item.title}</div>
                  <div>Quantity: {item.quantity}</div>
                
             </div>
                  )
              
            })}    
                  <button className="cancel_order" onClick={()=>{
                    removeItem(index)
                  }}>Order Cancel</button>
              <h2>Total: ₹{(total*93).toFixed(2)}</h2>
          </div>
        )
      }) : <h1 className="empty-order">Please Place Your Order</h1>
   }
    

  </>
   
 )
}

export default My_Orders 




