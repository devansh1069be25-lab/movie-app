import { useSelector,useDispatch } from "react-redux";
import { toggleTheme } from "./themeSlice";
import "./App.css";
function App(){
   const theme = useSelector(
    (state)=>state.theme.theme
  );
  const dispatch = useDispatch();
return(
  <div className={`app ${theme}`}>
  <h1>Toggle theme</h1>
  <h2>Mode:{theme}</h2>
<button onClick={()=>dispatch(toggleTheme())} > Toggle Theme</button>
  </div>
  
 
)
}
export default App;