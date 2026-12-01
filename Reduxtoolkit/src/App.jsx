
// import { useState } from "react";
// import { useSelector, useDispatch } from "react-redux";

// import {
//   increment,
//   decrement,
//   reset,
//   incrementByAmount
// }  from "./counterSlice";;

// function App() {
//   const count = useSelector((state) => state.counter.value);
//   const dispatch = useDispatch();

//   const [amount, setAmount] = useState(5);

//   return (
//     <div style={{ textAlign: "center", marginTop: "60px" }}>
//       <h1>Redux Toolkit Counter</h1>

//       <h2>Count: {count}</h2>

//       <button onClick={() => dispatch(increment())}>
//         Increment
//       </button>

//       <button onClick={() => dispatch(decrement())}>
//         Decrement
//       </button>

//       <button onClick={() => dispatch(reset())}>
//         Reset
//       </button>

//       <br /><br />

//       <input
//         type="number"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />

//       <button
//         onClick={() => dispatch(incrementByAmount(amount))}
//       >
//         Add Amount
//       </button>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import {
  increment,
  decrement,
  reset,
  incrementByAmount
} from "./counterSlice";

function App(){
  const count = useSelector((state)=>state.counter.value);
  const dispatch = useDispatch();
  const [amount,setAmount]=useState(5);
  return(
    <div>
      <h1>Redux Tool Kit</h1>
      <h2>Count:{count}</h2>

      <button onClick={()=>dispatch(increment())}>Increment</button>
      <button onClick={()=>dispatch(decrement())}>decrement</button>
      <button onClick={()=>dispatch(reset())}>reset</button><br></br><br></br>
      <input type="Number" value={amount} onChange={(e)=> setAmount(e.target.value)}/>
      <button onClick={()=>dispatch(incrementByAmount(amount))}> Add Amount</button>
    </div>
  )
}
export default App;