import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  const [users, setUsers] = useState([]);
  async function getData(){
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    console.log(response);
    setUsers(response.data)
    console.log(users)

  }

  return (
    <div>
      
      <button onClick={getData}>Fetch</button>
      {users.map((elem,idx)=>{
        return <h1 key={idx}>{elem.name}</h1>

      })}
    </div>
  )
}

export default App