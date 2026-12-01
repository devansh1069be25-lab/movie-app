import DashBoard from "./assets/Pages/DashBoard";
import { createContext } from "react";

export const UserContext = createContext();
const App =()=>{
  let login ={
    username:"react",
    password:"123"
  }
return(<>
<UserContext.Provider value={login}>
<DashBoard/>
</UserContext.Provider>

</>)
}
export default App;