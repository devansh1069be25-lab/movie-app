// function App() {
//   let [user,setUser]=useState({
// username:"",
// password:""
//   });
//   function check(){

//   }
//   function submit(){
//     if(user.username="xyz" && user.password=="123")
//       alert("succes")
//     else alert("worng");
//   }
//   return (
//     <>
//     <h1>Login Form</h1>
//       <form action="">
//         <input type="text" name="userName" value={user.username} onChange={check} id="" placeholder="Enter username"/><br/>
//         <input type="password" name="userName" value={user.password} onChange={check} placeholder="********"/>
//         <button onClick={submit}>Login</button>
//       </form>
//     </>
//   );
// }

// export default App;
// \

import { useState} from "react";

function App(){

  let [user,setUser] = useState({
    username:"",
    password:""
  });

  function check(e){
    setUser({...user,
      [e.target.name]:e.target.value
    })
  }

  function submit(){
    if(user.username=="xyz"&& user.password=="123"){
      alert("success")
    }else{
      alert("Invalid")
    }
  }
  return(<>
  <h1>Login Page</h1>
  <form action="">
    <input type="text" name="username" value = {user.username} onChange={check} id="" placeholder="Enter username"/><br/>
    <input type="password" name="password" value = {user.password} onChange={check} id="" placeholder="*********"/><br/>
    <button onClick={submit}>Login</button>
  </form>
  </>)
}

export default Appn