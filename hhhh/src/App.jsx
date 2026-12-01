import React from 'react'

const App = () => {

  const [page,setPage] = useState();
  return (<>
  
    <h1>React Tab</h1>
    <button onClick={()=>setPage("Profile")}>Profile</button>
    <button>Orders</button>
    <button>Setting</button>

    <hr/>

    {
      page=="Profile" && <h1>Profile Page</h1>
    }
  </>)
}

export default App