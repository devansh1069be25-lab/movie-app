// // import {useState} from "react";
// // function App(){
// //   const [text, setText] = useState("");
// //   const [pass, setPass] = useState("");

// //   let obj = {
// //     user:"Arman",
// //     password:"12345678"
// //   }
// //   function inp(e){
// //     setText(e.target.value);
// //   }
// //   function password(e){
// //     setPass(e.target.value);
// //   }

// //   function compare(){
// //     if(obj.user == text && obj.password == pass){
// //       alert("Success");
// //     }
// //     else{
// //       alert("Reject");
// //     }
// //   }
// //   return(<>
// //   <input type="text" placeholder="Enter Name" value = {text} onChange={inp} /><br/>
// //   <input type="password" placeholder="Enter password" value = {pass} onChange={password} />

// //   <button onClick = {compare}>Submit</button>
// // </>)
// // }
// // export default App;
// import { useState } from "react";
// function App(){
//   const [text,setText]=useState("");
//   const[pass,setPass] = useState("");
//   let obj={
//     username:"Divu",
//     password:262007
//   }
//   function inp(e){
// setText(e.target.value);
//   }
//   function pw(e){
//     setPass(e.target.value)
//   }
// function compare(){
//   if(obj.username ==text && obj.password ==pass){
//     alert("Login SuccesFull")
//   }
//   else{
//     alert("Login failed");
//   }
// }

//   return(
//     <>
//     <div>
//     <h1>Login Form</h1>
//     <form>

//       <input type="text" placeholder="Enter username" value={text} onChange={inp}/><br></br>
//       <input type="password" placeholder="Enter Password" value ={pass} onChange={pw}/><br></br>
//     </form>
//     <button onClick={compare}>Submit</button>
//     </div>
//     </>
//   )
// }
// export default App;
const products = [
  { id: 1, name: "HP Laptop", category: "Laptop", price: 45000 },
  { id: 2, name: "Dell Laptop", category: "Laptop", price: 55000 },
  { id: 3, name: "Samsung Mobile", category: "Mobile", price: 25000 },
  { id: 4, name: "iPhone", category: "Mobile", price: 60000 },
  { id: 5, name: "Nike Shoes", category: "Shoes", price: 3000 },
  { id: 6, name: "Adidas Shoes", category: "Shoes", price: 5000 },
];
import React from 'react'

const App = () => {
  const [search,setSearch ] = useState("");
  const searchProduct = products.filter((val)=>
  val.name.includes(search));
  return (
    
    <div>
    <h1>Search Product</h1>  
    <input type ="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
{products.map((val)=>(
  <h3>{val.name} -- {val.price}</h3>
))}
    </div>
  )
}

export default App;
