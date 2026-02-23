import React, { useState } from 'react'

const App = () => {
  
  const [username, setUsername] = useState('')

  const [users, setUsers] = useState(['abc'])

  const submitHandler = (e) => {
    e.preventDefault()
    const oldUsers = [...users]
    oldUsers.push(username);
    console.log(oldUsers)    
    setUsers(oldUsers)
    setUsername('')
  }

  return (
    <div className='bg-zinc-700 h-screen'>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }}>
          <input 

          onChange={(e)=>{
            setUsername(e.target.value)
          }} 
          value={username}
          required
          className='bg-zinc-300 p-4' type="text" placeholder='Enter text' /> <br/>

          <button className='bg-blue-300 px-3 py-4 rounded-md mt-5'>Submit</button>
        </form>

        {users.map((name,idx)=>{
          return <h1 key={idx} className='text-3xl'>{name}</h1>
        })}
    </div>
  )
}

export default App