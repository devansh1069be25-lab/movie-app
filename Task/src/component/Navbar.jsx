
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="h">
      <Link to="/" style={{textDecoration:"none"}}>Home</Link>{" |  "}
      <Link to="/about" style={{textDecoration:"none"}}>About</Link>{" | "}
      <Link to="/login" style={{textDecoration:"none"}}>Login</Link>
    </div>
  );
};

export default Navbar;
