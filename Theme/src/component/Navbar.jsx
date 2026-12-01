import {useSelector,useDispatch} from "react-redux";
import { toggleTheme } from "../themeSlice";

function Navbar(){
  const theme=useSelector((state)=>state.theme.theme);
  const dispatch = useDispatch();
  return(
    <nav>
        <h2>My Application</h2>
        <button onClick={()=>dispatch(toggleTheme())}>
            { theme === "light"?"Dark Mode":"Light Mode" }
        </button>
    </nav>
  );
}
export default Navbar;