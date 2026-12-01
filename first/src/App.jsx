// import {useState} from "react";
// // import "./App.css";
// function App(){
//   const [count,setValue]=useState(0);
//   function increase(){
//     setValue(count+1);
//   }
//   function decrease(){
//     setValue(count-1);
//   }
//   function reset(){
//     setValue(0);
//   }
//   return(
//     <>
//     <div className="c">
//     <h1>Counter App</h1>
//     <h2>{count}</h2>
//     <button onClick={increase}>Increase</button>
//     <button onClick={decrease}>Decrease</button>
//     <button onClick={reset}>Reset</button>
//     </div>
//     </>

//   );
// }
// export default App;
// // import { useEffect } from "react";
// // import { useState } from "react";
// // import "./App.css";
 
// // function App(){
// //   const [count,setCount] =useState(0);
// //   const [running,setRunning]=useState(false);
// //   const [data,setData]=useState()
// //   useEffect(()=>{
// //     if(running){
// //       const timer = setInterval(()=>{
// //         setCount((count)=>count+1);
// //       },1000);
// //       return ()=>{
// //         clearInterval(timer);
// //       };
// //     }
// // },[running]);
// //   function start(){
// //     setRunning(true);
// //   }
// //   function stop(){
// //     setRunning(false);
// //   }
// //   function reset(){
// //     setRunning(false);
// //     setCount(0);
// //   }
// //   function lap(){
// // setData([...data,])
// //   }
// //   return(
  
// // <>

// // <h1 className="c">Stop Watch</h1>
// // <h2 className="v">{count}</h2>

// // <div className="u">
// // <button onClick={start} className="green">Start</button>
// // <button  onClick={stop} className="red">Stop</button>
// // <button  onClick={reset} className="yo">Reset</button>
// // <butoon></butoon>
// // {data.length==0?<h1>No Data</h1>}
// // </div>
// // </>



// //   )
// // }
// // export default App;
// import { useEffect } from "react";
// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [count, setCount] = useState(0);
//   const [running, setRunning] = useState(false);
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     if (running) {
//       const timer = setInterval(() => {
//         setCount((count) => count + 1);
//       }, 1000);

//       return () => {
//         clearInterval(timer);
//       };
//     }
//   }, [running]);

//   function start() {
//     setRunning(true);
//   }

//   function stop() {
//     setRunning(false);
//   }

//   function reset() {
//     setRunning(false);
//     setCount(0);
//   }

//   function lap() {
//     setData([...data, count]);
//   }

//   return (
//     <>
//       <h1 className="c">Stop Watch</h1>
//       <h2 className="v">{count}</h2>

//       <div className="u">
//         <button onClick={start} className="green">Start</button>

//         <button onClick={stop} className="red">Stop</button>

//         <button onClick={reset} className="yo">Reset</button><br/><br/>

//         <button onClick={lap}>Lap</button>

//         {data.length == 0 ? <h1>No Data</h1> : null}

//         {data.map((item) => (
//           <p>{item}</p>
//         ))}
//       </div>
//     </>
//   );
// }

// export default App;

// import { useState } from "react";
// function App(){
//   const[count,setCount]=useState(0);
//   function increase(){
//     setCount(count+1);

//   }
//   function decrease(){
//     setCount(count-1);
    
//   }
//   function reset(){
//     setCount(0);
//     }

//     return(
//       <>
//       <div>
//         <h1>Counter APP </h1>
//         <h2>{count}</h2>
//       <button onClick={increase}>Increase</button>
//         <button onClick={decrease}>Decrease</button>
//         <button onClick={reset}>Reset</button>
//         </div>
//       </>
      
//     )
// }
// export default App;

//create a compnent whit an input box that display the enterd text below the input in real time
import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  function change(event) {
    setText(event.target.value);
  }

  return (
    <>
      <input
        type="text"
        onChange={change}
      />

      <h2>{text}</h2>
    </>
  );
}

export default App;