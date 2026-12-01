
import {useSelector,useDispatch} from "react-redux";
function Profile(){
  const theme=useSelector((state)=>state.theme.theme);
  const dispatch = useDispatch();
  return(
    <div>
      
<h1>User Profile</h1>
      <p>Name: Rahul</p>
      <p>Role: Employee</p>

    </div>
  );
}
export default Profile;