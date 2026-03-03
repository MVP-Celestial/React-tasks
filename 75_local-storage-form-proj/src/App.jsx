import React, { useState } from "react";
import Card from "./Components/Card";

const App = () => {
  const [username, setUsername] = useState("");
  const [image, setImage] = useState("");
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  
  const localData = localStorage.getItem('all-users')

  console.log(JSON.parse(localData))
  
  const [allusers, setAllUsers] = useState([]);




  

  const formHandler = (e) => {
    e.preventDefault();

    
    setAllUsers([...allusers, newUser]);
    const olduser = [...allusers]
    olduser.push({username, image, role, description})
    setAllUser(olduser)

    // Clear form
    setUsername("");
    setImage("");
    setRole("");
    setDescription("");
  };

  const deleteHandler = (idx) => {
    const copyUsers = [...allusers]
    copyUsers.splice(idx,1)
    setAllUsers(copyUsers); 
      console.log("deleted")
  }

  return (
    <div className="min-h-screen bg-blue-900 flex flex-col items-center p-10">
      
      {/* FORM */}
      <form
        onSubmit={formHandler}
        className="w-96 bg-zinc-600 p-6 rounded-lg flex flex-col gap-4"
      >
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="p-2 rounded-md border-2 border-orange-300 outline-none"
          type="text"
          placeholder="Name"
        />

        <input
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
          className="p-2 rounded-md border-2 border-orange-300 outline-none"
          type="text"
          placeholder="Image URL"
        />

        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
          className="p-2 rounded-md border-2 border-orange-300 outline-none"
          type="text"
          placeholder="Role"
        />

        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="p-2 rounded-md border-2 border-orange-300 outline-none"
          type="text"
          placeholder="Description"
        />

        <button className="bg-purple-400 py-2 rounded-md hover:bg-purple-500 transition">
          Add
        </button>
      </form>

      {/* CARDS SECTION */}
      <div className="flex flex-wrap justify-center gap-6 mt-10">
        {allusers.map((user, idx) => (
          <Card
            idx={idx}
            username={user.username}
            image={user.image}
            role={user.role}
            description={user.description}
            deleteHandler={deleteHandler}
          />
        ))}
      </div>
    </div>
  );
};

export default App;