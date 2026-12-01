// import { useState,useEffect } from "react";
// import "./App.css"

// function App(){
//   const [ count,setCount ] =useState(0);
//   const [ running,setRunning ] = useState(false);
//   const [ laps,setLaps ] =useState([]);
//   useEffect(()=>{
//     if(running){
//       let timmer = setInterval(()=>{
//         setCount((count)=>count+1);
//       },1000);
//       return()=>{
//         clearInterval(timmer);
//       };
//     }
//   },[running]);
//   function start(){
//     setRunning(true);
//   }
//   function stop(){
//     setRunning(false);
//   }
//   function reset(){
//     setRunning(false);
//     setCount(0);
//     setLaps([]);
//   }
//   function Lap(){
// setLaps([...laps,count]);

//   }
//   return(
//     <>
//     <div className="H">
//     <h1 className="p">Stop-Watch</h1>
//     <h2>{count}</h2>
//     <button onClick ={start}>Start</button>
//     <button  onClick ={stop}>Stop</button>
//     <button  onClick ={reset}>Reset</button>
//     <button onClick ={Lap}>Laps</button>
//     </div>
//     <div>
//       {laps.map((laps,index)=>(
//         <p key ={index}>Lap {index+1}</p>
//       ))}
//     </div>
//     </>
//   )
// }
// export default App;
import { useEffect,useState } from "react";
function App(){

  const[ count,setCount ]= useState(0);
  const[running,setRunning] = useState(false);
 const [laps,setLap] = useState([]);

useEffect(()=>{
  if(running){
    let timmer = setInterval(()=>{
      setCount((count)=>count+1);
    },2000);

    return()=>{
      clearInterval(timmer);

    }
  }
},[running]);

function start(){
  setRunning(true);
}
function stop(){
  setRunning(false);
}
function reset(){
  setRunning(false);
  setCount(0);
  setLap([]);
}
function lap(){
  setLap([...laps,count])
}
return (
  <>
  <h1>Stop Watch</h1>
  <h2>{count}</h2>
  <button onClick={start}>Start</button>
  <button onClick={stop}>Stop</button>
  <button onClick={reset}>Reset</button>
  <button onClick={lap}>Lap</button>
  <div>
    {laps.map((map,index)=>(
      
      <p>Lap {index+1}</p>
    ))}
  </div>
  </>
)

}
export default App;
