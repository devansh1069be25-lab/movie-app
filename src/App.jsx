// import { useState } from "react";

// function App() {
//   const [timer, setTime] = useState(0);
//   const [intervalId, setIntervalId] = useState(null);

//   function start() {
//     if (intervalId !== null) return;

//     const id = setInterval(() => {
//       setTime((prev) => prev + 1);
//     }, 1000);    

//     setIntervalId(id);
//   }

//   function stop() {
//     clearInterval(intervalId);
//     setIntervalId(null);
//   }

//   return (
//     <>
//       <h1>Stop Watch</h1>

//       <h3>{timer}</h3>

//       <button onClick={start}>Start</button>
//       <button onClick={stop}>Stop</button>
//     </>
//   );
// }

// export default App;