// import {BrowserRouter,Routes,Route,NavLink} from "react-router-dom";
// import "./App.css";
// import Home from "./assets/component/Home.jsx";
// import About from "./assets/component/About.jsx";
// import Contact from "./assets/component/Contact.jsx";
// import "./App.css";

// function App(){
//   return(
//     <>
//     <BrowserRouter>
//     <nav>
//       <NavLink to="/" className={({ isActive})=> isActive?"active":""}> Home </NavLink>
   
//      <NavLink
//             to="/about"
//             className={({ isActive }) => isActive ? "active" : ""}
//           >
//             About
//           </NavLink>

//           <NavLink
//             to="/contact"
//             className={({ isActive }) => isActive ? "active" : ""}
//           >
//             Contact
//           </NavLink>
//            </nav>
//            <Routes>
//             <Route path="/" element={<Home/>} />
//             <Route path="/about" element={<About/>} />
//             <Route path="/contact" element={<Contact/>} />
//            </Routes>

//     </BrowserRouter>
//     </>
//   );

// }
// export default App;
import { BrowserRouter,Route,Router,NavLink, Routes } from "react-router-dom";
import "./App.css";
import Home from "./assets/component/Home.jsx";
import  About from "./assets/component/About.jsx";
import Contact from "./assets/component/Contact.jsx";

function App(){
  return(
    <BrowserRouter>
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/About">About</NavLink>
      <NavLink to ="/Contact">Contact</NavLink>
    </nav>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/About" element={<About/>}></Route>
      <Route path="/Contact" element={<Contact/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}
export default App;