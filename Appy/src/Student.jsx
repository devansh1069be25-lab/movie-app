import { NavLink, Outlet } from "react-router-dom";

function Student() {
  return (
    <div>
      <h1>Student Dashboard</h1>

      <nav>
        <NavLink to="Profile">Profile</NavLink>
        {" | "}
        <NavLink to="Courses">Courses</NavLink>
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}

export default Student;