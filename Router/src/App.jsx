
import { BrowserRouter,Route,Routes,NavLink } from "react-router-dom";
import Home from "./Home";
import Student from "./Student";
import Profile from "../Profile";
import Course from "./Course";
import Login from "./Login";
function App(){
  return(
    <>
    <BrowserRouter>
    
    <nav>
<h1>Student Portal</h1>
<NavLink to="/">Home</NavLink>

<NavLink to="/Student">Student</NavLink>
<NavLink to="/Login">Login</NavLink>
    </nav>
    <Routes>
      <Route path="/" element={<Home/>}/>

      <Route path="/Student" element={<Student/>}>
      <Route path="Profile" element={<Profile/>}/>
      <Route path="Course" element={<Course/>}/>
      </Route>
      <Route path="/Login" element={<Login/>}/>
      
    </Routes>
   
    </BrowserRouter>
     </>
  )
}
export default App;