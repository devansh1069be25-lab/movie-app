import { useState } from "react";
import "./App.css"

const App=()=>{
const [model,setModel] =useState(false);
function display(){
setModel(true)
}

  return (<>
  <h1>React Model</h1>
  <button onClick ={display}>Open Modal</button>
  {
    model &&(
      <div className="modal-overlay">
        <div className="model">
          <h1>Data saved successfully</h1>
          
          <button onClick={()=>setModel(false)}>Close</button>
        </div>
      </div>
    )
  }
  </>)
}
export default App;