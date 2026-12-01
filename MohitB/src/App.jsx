import {useSelector,useDispatch} from "react-redux";
import { applyLeave,cancelLeave } from "./createSlice";
import { use } from "react";

function App(){
  const remainingLeaves=useSelector(
    (state)=>state.Leave.remainingLeave
  );
  const dispatch = useDispatch();
return(
  <>
  <h1>Leave Analyzer</h1>
  <h2>RemainingLeave:{remainingLeaves}</h2>
  <button onClick={()=>dispatch(applyLeave())} disabled={remainingLeaves==0}>applyLeave</button>
  <button onClick={()=>dispatch(cancelLeave())} disabled={remainingLeaves==12}>cancelLeave</button>
  
  </>
)
}
export default App;