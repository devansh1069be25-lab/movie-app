// import {toast,ToastContainer} from "react-toastify"

// function App(){
// return(<>

//   <h1>Toast Notification</h1>
//   <button onClick={()=>toast.success("saved")}>Success</button>
//   <button onClick={()=>toast.error("saved")}>Error</button>
//   <button onClick={()=>toast.warn("saved")}>Warning</button>
//   <button onClick={()=>toast.info("saved")}>Information</button>


//   <ToastContainer position="top-center" autoClose={3000} closeButton={false} theme="colored" draggable newesOnTop ></ToastContainer>

// </>)

// }

import {toast,Toaster} from "sonner"

function App(){
return(<>

  <h1>Toast Notification</h1>
  <button onClick={()=>toast.success("saved")}>Success</button>
  <button onClick={()=>toast.error("error")}>Error</button>
  <button onClick={()=>toast.warning("warn")}>Warning</button>
  <button onClick={()=>toast.info("info")}>Information</button>


  <Toaster position="top-center" richColors closeButton={true} duration={2000} theme="dark"></Toaster>

</>)

}



export default App