import './App.css'
import {useState} from 'react'
import { useNavigate } from 'react-router-dom';


export function Address() {

  var navigate = useNavigate()

  
   var [order,setorder] = useState(false)
  
   var [name,setname] = useState('')
   var [address1,setaddress1] = useState('')
   var [address2,setaddress2] = useState('')
   var [country,setcountry] = useState('')
   var [state,setstate] = useState('')
   var [city,setcity] = useState('')
   var [pin,setpin] = useState('')
  
  
   var [error1,seterror1] = useState('')
   var [error2,seterror2] = useState('')
   var [error3,seterror3] = useState('')
   var [error4,seterror4] = useState('')
   var [error5,seterror5] = useState('')

   var [error6,seterror6] = useState('')
   var [error7,seterror7] = useState('')

  
  return (
   
    
    <form id="form_1">

      
      <div className="form_2"> 
         <h1>Fill The Address :</h1>
        
      <div className="col-12">
        <label className="form-label">Full name :</label>

        <input
          type="text"
          className="form-control"
          placeholder="Full name"
          aria-label="Full name" onChange={(v)=>{
            setname(v.target.value)
        }}/>
        <p>{error1}</p>
      </div>

      
      
      <div className="col-12">
        <label htmlFor="inputAddress" className="form-label">
          Address 1 :
        </label>

        <input
          type="text"
          className="form-control"
          id="inputAddress"
          placeholder="1234 Main Street"
         onChange={(v)=>{
            setaddress1(v.target.value)
        }}/>
        <p>{error2}</p>
      </div>


      
      <div className="col-12">
        <label htmlFor="inputAddress2" className="form-label">
          Address 2 :
        </label>

        <input
          type="text"
          className="form-control"
          id="inputAddress2"
          placeholder="Apartment, studio, or floor"
          onChange={(v)=>{
            setaddress2(v.target.value)
        }}/>
        <p>{error3}</p>
      </div>



      

  <div className="col-sm-7">
    <label htmlFor="inputAddress2" className="form-label">
          Country :
        </label>
    
    <input
      type="text"
      className="form-control"
      placeholder="Country"
      aria-label="Country"
      onChange={(v)=>{
            setcountry(v.target.value)
        }}/>
    <p>{error4}</p>
  </div>


  <div className="col-sm">
    <label htmlFor="inputAddress2" className="form-label">
          State :
        </label>

    <input
      type="text"
      className="form-control"
      placeholder="State"
      aria-label="State"
      onChange={(v)=>{
            setstate(v.target.value)
        }}/>
    <p>{error5}</p>
  </div>


  <div className="col-sm-7">
     <label htmlFor="inputAddress2" className="form-label">
          City :
        </label>
    
    <input
      type="text"
      className="form-control"
      placeholder="City"
      aria-label="City"
    onChange={(v)=>{
            setcity(v.target.value)
        }}/>
    <p>{error6}</p>
  </div>
      

  <div className="col-sm">
     <label htmlFor="inputAddress2" className="form-label">
         Postal pin :
        </label>
    
    <input
      type="number"
      className="form-control"
      placeholder="Postal pin"
      aria-label="Pin"
    onChange={(v)=>{
            setpin(v.target.value)
        }}/>
    <p>{error7}</p>
  </div>

  
  
  <button type="button" onClick={()=>{
       if(name==''){
         seterror1('Enter The Name')
       }else {
         seterror1('')
       }if(address1==''){
         seterror2('Enter The Address')
       }else{
         seterror2('')
       }if(address2==''){
         seterror3('Enter The Address 2')
       }else {
         seterror3('')
       }if(country==''){
         seterror4('Enter The Country')
       }else{
         seterror4('')
       }if(state==''){
         seterror5('Enter The State')
       }else{
         seterror5('')
       }if(city==''){
         seterror6('Enter The City')
       }else{
         seterror6('')
       }if(pin==''){
         seterror7('Enter The pin')
       }else{
         seterror7('')
       }if(name&&address1&&address2&&country&&state&&city&&pin){
           navigate('/ordersummary',{state:{name:name,address1:address1,address2:address2,state1:state,city:city,pin:pin}})
       }
  }}>Continue</button>
    
        
   </div>   
    </form>
  );
}