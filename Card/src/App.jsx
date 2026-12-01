import React from "react";
import "./App.css";
function App(){
  let product =[
    {
      id:1,
      imageUrl:"https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      tittle:"Running Shoes",
    },
    {
      id:2,
      imageUrl:"https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      tittle:"Smart Watch",

    },
    {
      id:3,
      imageUrl:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      tittle:"Running Shoes"},
      {
        id:4,
      imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
      tittle: "Camera"
      },
       {
        id:5,
      imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      tittle: "Camera"
      },
      {
        id:6,
      imageUrl:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
      tittle:"Laptop"
      },
      {
        id:7,
      imageUrl: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      tittle:"Backpack"
      },
      {
        id:8,
      imageUrl:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
      tittle:"T-Shirt"
      },
      {
        id:9,
      imageUrl:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
      tittle:"Sandal"
      },
{
  id: 10,
  imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
  title: "Sunglasses"
},
{
  id: 11,
  imageUrl: "https://images.unsplash.com/photo-1580894908361-967195033215",
  title: "Office Desk Setup"
},
{
  id: 12,
  imageUrl: "https://images.unsplash.com/photo-1503602642458-232111445657",
  title: "Wooden Table"
}
 ];
return(
  <>
  <div className="product">
  {product.map((val)=>(
   
      <div className="card">
    <img src={val.imageUrl} alt="error"/>
    <h1>{val.tittle}</h1>
    </div>
  ))}
  </div>
  </>
)
}
export default App;