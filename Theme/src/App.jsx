
import { useSelector } from "react-redux";
import Navbar from "./component/Navbar";
import DashBoard from "./component/Dashboard";
import Profile from "./component/Profile";
import "./App.css";

function App() {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div className={`app ${theme}`}>
      <Navbar />
      <DashBoard />
      <Profile />
    </div>
  );
}

export default App;
