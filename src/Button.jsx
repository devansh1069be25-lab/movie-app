// function Button(props) {
// //   return <button>{props.name}</button>;
//  return<>
//  <ul>
//     {props.age.map((val)=>
//     <li> (val)</li>

//     )}
//  </ul>
//  </>
// }
// export default Button;
import React from "react";
function App(){
  let count =0;
  return <>
  <h1>{count}</h1>
  <button onClick={handleClick}>Count++</button>
  </>

}
export default App;