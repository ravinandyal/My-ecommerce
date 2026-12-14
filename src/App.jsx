import {BrowserRouter,Routes,Route,Link} from 'react-router-dom';
import './App.css'
import Fetch from './Api.jsx'
import {useState} from 'react'
import Cart from './Cart.jsx'
import Api_full_info from './Api_full_info'
import {Ordersummary} from './Ordersummary.jsx'
import My_Order from './My_Orders.jsx'


export function Home(props){

   var [s,c] = useState('')
   return(
     <>

           
       <label id="search">Search:</label>
       <input type="text" value={s} onChange={(v)=>{
          c(v.target.value) 
       }}/>
       <h1>Products:</h1>
       <Fetch Search={s}/>
       
       </>
   )
}

function About(){
   return(
     <>
       <h1>About us:</h1>

       

<p> We are committed to providing 
  high-quality products and an exceptional 
  shopping experience to our customers. 
  Our goal is to make online shopping simple, 
  convenient, and enjoyable. We offer a wide range of 
  products to meet different customer needs, 
  with a focus on quality, affordability, and customer 
  satisfaction. We believe in building long-term 
  relationships with our customers through trust, 
  reliability, and excellent service.</p>
       
     </>
   )
 }

function Contact(){
   return(
     <>
   <h1>Contact Us:</h1>

<p>
  We'd love to hear from you! If you have any questions,
  suggestions, or need assistance with our products and services,
  feel free to get in touch with us. Our friendly support team
  is always ready to help you.
</p>

<p>Email: support@yourstore.com</p>
<p>Phone: +91 98765 XXXXX</p>
<p>Address: Bangalore, Karnataka, India</p>        
     </>
   )
 }



function App(){

var [cart,setcart] = useState([])
var cartcount = cart.length;
console.log(cartcount)
  
   return (
     <>
      <BrowserRouter>
        
<nav>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/contact">Contact</Link>
  <Link to="/cart" className="cart_link">Cart
  <span className="cart_count">{cartcount}</span> 
  </Link>
  <Link to="/myorder">My Order</Link>
</nav>


        
  
 
        
       <Routes>         
         <Route path="/" element={<Home cart={cart} setcart={setcart}/>}/>
         <Route path="/about" element={<About/>}/>
         <Route path="/contact" element={<Contact/>}/>      
         <Route path="/cart" element={<Cart add={cart} setcart={setcart}/>}/>
         <Route path="/products" element={<Api_full_info cart={cart} setcart={setcart}/>}/>
         <Route path="/ordersummary" element={<Ordersummary cart={cart}/>}/>
         <Route path="/myorder" element={<My_Order/>} />
       </Routes>
      
     </BrowserRouter>
      
     </>
   )
 }


export default App