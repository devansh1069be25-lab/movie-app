import React from 'react'
import {NavLink} from "react-router-dom";
import { Outlet } from 'react-router-dom';

function Student() {
  return (
    <div>
      <NavLink to="/Student/Profile">Profile</NavLink>
      {" | "}

      <NavLink to="/Student/Course"> Course</NavLink>
      <Outlet/>
    </div>
  )
}

export default Student
