import React from "react";
import{useState,useEffect} from "react"
import axios from "axios"

function App(){
  

  const[product,setProduct]=useState([]);
  const[loading,setLoading]=useState(true);
  const[err,setErr]=useState("");
  useEffect(()=>{
  axios.get("https://fakestoreapi.com/products").then((res)=>{


    setProduct(res.data);
    setLoading(false);
  }).catch((err)=>{
    setErr("No Products Found");

setLoading(false);

  })
},[]);
  if(loading){
    return <h1>Loading...</h1>
  }
  if(err)
    return <h2>{err}</h2>
  }
  return(<div>

    {product.map((pro)=>(
      <div key={pro.title}>

        <p>Title:{pro.title}</p>
        <p>Price:{pro.price}</p>

      </div>



  ))}




  </div>)

  


}
export default App;
