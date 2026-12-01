// import {useState} from 'react'
// import "./App.css"

// function App(){

//   const [task,settask] = useState("");
//   const [todos,setTodos] = useState([])

//   function addTodo(){
//     setTodos([...todos,task])
//     settask("")
//   }

//   function delTodo(index){
    
//       setTodos(todos.filter((_,idx)=>idx!==index))
//   }

//   return(<div>
//     <h1>Todo App</h1>
//     <div>
//       <input type="text" placeholder='Type here...' value={task} onChange={(e)=>settask(e.target.value)}></input>
//       <button onClick={addTodo}>Add</button>
//     </div>

//     <ul>
//       {todos.map((todo,index)=>(
//        <li key={index}>
//         <span>{todo}</span>
//         <button onClick={()=>delTodo(index)}>del</button>
//        </li>
//       ))}
//     </ul>
//   </div>)
// }

// export default App
import { useState } from "react";
function App(){
  const [todo,settode]=useState("");
  const [list,setList]=useState([]);

  function addtodo(){
 setList([...list,todo]);
 settode("");
  }
  function deltodo(index){
    setList(list.filter((_,idx)=>idx!== index));
  }
 
  return(
<>
<h1>Todo LIST</h1>
<input type ="text" placeholder="Type here..." value={todo} onChange={(e)=>settode(e.target.value)}/>
<button onClick={addtodo}>Add</button>

<ul>
  {list.map((todo,index)=>(
    <li>
      <span>{todo}</span>
      <button onClick={()=>deltodo(index)}>delete</button>
    </li>
  ))}
</ul>
</>

  )
  


}
 export default App;