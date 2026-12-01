import React, { useContext } from 'react'
import { UserContext } from '../../App';

const User = () => {
    const data =useContext(UserContext);
  return (
    <div>
        <h1>Hello {data.username}</h1>
      
    </div>
  )
}

export default User
