import { useSelector ,useDispatch } from "react-redux";
import { applyLeave,cancelLeave } from "./createSlice";
import "./App.css";

function App(){
  const remainingLeaves =useSelector(
    (state)=>state.leave.remainingLeaves
  );
  const dispatch = useDispatch();
  return(
<div>
  <h1 className="Appy">LeaveAnalyzer</h1>
  <h2 className="Appy2">Remainig Leaves: {remainingLeaves}</h2>
  <button onClick={()=>dispatch(applyLeave())} disabled={remainingLeaves === 0} className="btn">applyLeave</button>
  <button onClick={()=>dispatch(cancelLeave())} disabled={remainingLeaves === 12} className="btn2 ">cancelLeave</button>

</div>
  );
}
export default App;
