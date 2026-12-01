// import {useState} from "react";
// function App(){
//   const [count,setCount] =useState(0);
//   function increase(){
//     if(count<10){
//       setCount(count+1);
//     }
    
//   }
//   function decrease(){
//     if(count>0){
//       setCount(count-1);
//     }
   
//   }
//   function reset(){
//     setCount(0)
//   }
//   return(<>
//   <h1>counter App</h1>
//   <h2>{count}</h2>
//   <button onClick={increase}>increase</button>
//   <button onClick={decrease}>decrease</button>
//   <button onClick={reset}>reset</button>

//   </>)
// }
// export default App;
// import { useState,useEffect } from "react";
// function App(){
// const[count,setCount]=useState(0);
// const[running,setRunning]=useState(false);
// const[laps,setLap]=useState([]);
// useEffect(()=>{
//   if(running){
//   let timmer = setInterval(()=>{
//     setCount((count)=>count+1);
//   },1000)
//   return()=>{
//     clearInterval(timmer);
//   }
//   }
// },[running])

// function start(){
//   setRunning(true);
// }
// function stop(){
//   setRunning(false);
// }
// function reset(){
//   setRunning(false);
//   setCount(0);
// }
// function lap(){
//   setLap([...laps,count]);

// }

// return (<>
// <h1>StopWATCH</h1>
// <h2>{count}</h2>
//  <button onClick={start}>start</button>
//   <button onClick={stop}>stopt</button>
//    <button onClick={reset}>reset</button>
//     <button onClick={lap}>Lap</button>
//     <div>
//       {laps.map((laps,index)=>(
//      <p>Lap {index+1}:{laps}</p>
//       ))}
//     </div>

// </>)}
// export default App;
// 
import { useState } from "react";
function App(){
  const[text,setText]=useState("");
  const[list,setList]=useState([]);
function inp(e){
  setText(e.target.value)
}
function addtodo(){
  setList([...list,text])
  setText("");
}
function deltodo(index){
  setList(list.filter((_,idx)=>idx!==index))
}
  return (<>
  <input type="text" placeholder="type here" value={text} onChange={inp}/>
  <button onClick={addtodo}>ADD</button>
  <div>
    {list.map((list,index)=>(
      <div>
        <span>{list}</span>
        <button onClick={()=>deltodo(index)}>delete</button>
      </div>
    ))}
  </div>
  </>)
}
export default App;