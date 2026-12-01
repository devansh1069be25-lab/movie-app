import {useSelector,useDispatch} from "react-redux";

function DashBoard(){
  const theme=useSelector((state)=>state.theme.theme);
  const dispatch = useDispatch();
  return(
    <div>
        <h1>Welcome to Dashboard</h1>

    </div>
  );
}
export default DashBoard;
