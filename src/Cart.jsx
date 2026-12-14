import {useState,useEffect} from 'react'
import {Address} from './Address.jsx'

function Cart1(props){


  var [a,b] = useState([])
  var [cart,cartshow] = useState(false)
     
 

  //count increse function
 function add2(v) {

  var r = props.add.find((x) => {
    return x.id == v.id;
  });

    if(r){
  var y =  props.add.map((x)=>{
          if(v.id==x.id){
            return {...x,quantity:x.quantity+1}
          }
        return x
      })  
    }
    props.setcart(y)

  }


//count decrese function
  
function decre2(v) {

  var r = props.add.find((x) => {
    return x.id == v.id;
  });

  // if(!r) emty return, if didnt get id
   if(!r) return

  // real code this
   if(r.quantity==1){

    var p = props.add.filter((x)=>{
       return r.id!=x.id
     })
    props.setcart(p)
   }else if(r){
          var y =  props.add.map((x)=>{
          if(v.id==x.id){
            return {...x,quantity:x.quantity-1}                      
          }
        return x
      })  
     props.setcart(y)
    }
    
  }


  // remove function
  function remove(v) {

   var r = props.add.filter((x) => {
    return x.id != v.id;
  });
     props.setcart(r)
  }


  // total

  var total = props.add.reduce((sum, v) => {
  return sum + (v.price * v.quantity);
}, 0);


      
     
  
   return (
     <><div className="tableDiv">
  <table border="1">
    <thead>
      <tr className="thead">
        <th>Image:</th>
        <th>Name:</th>
        <th>Price:</th>
        <th>Quantity:</th>
        <th>Total:</th>
        <th>Action:</th>
      </tr>
    </thead>
    
    <tbody>     
  {props.add.map((v) => {
    return (
      <tr key={v.id}>
     
        <td>
          <img src={v.image} width="60" />
        </td>

        <td>{v.title}</td>
        <td>{(v.price*93).toFixed(2)}</td>
        <td>{v.quantity}</td>
        <td>{(v.price * 93 * v.quantity).toFixed(2)}</td>

        <td>
          <button type="button" className="btn-solid theme-primary" onClick={() => add2(v)}>+</button>
          <button className="btn-solid btn-styled theme-danger" onClick={() => decre2(v)}>-</button>
          <button class="btn-solid btn-styled theme-warning" onClick={() => remove(v)}>Remove</button>
        </td>
    
      </tr>
    )
  })}      
</tbody>
  </table>
       
<div className="totalsection">
    <h3>Total:₹{(total*93).toFixed(2)}</h3>
    <button onClick={()=>{
         cartshow(true)
    }}>Continue</button>
  </div>       
  </div>

       {cart && <Address/>}    
     </>
   )
}


export default Cart1


