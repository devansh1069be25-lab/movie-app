import React from 'react'
import {Routes,Route,BrowserRouter,NavLink} from "react-router-dom";
import Home from './Home';
import Login from './Login';
import Student from './Student';
import Courses from './Courses';
import Profile from './Profile';
const App = () => {
  return (
    <>
    <BrowserRouter>
    <nav>
      <h2>Student Portal </h2>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/Student">Student</NavLink>
      <NavLink to="/Login">Login</NavLink>
    </nav>
    <Routes>
      <Route path="/" element={<Home/>}/>

      <Route path="/Student" element={<Student/>}>
      <Route path="Profile" element={<Profile/>}/>
      <Route path="Courses" element={<Courses/>}/>
      </Route>
      
      <Route path="/Login" element={<Login/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;