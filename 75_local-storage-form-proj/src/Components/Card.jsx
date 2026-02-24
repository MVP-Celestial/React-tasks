import React from "react";

export default function ProfileCard(e) {

    const deleteHandler = () => {
        console.log("deleted")
    }
  return (
    <div className="h-4 flex  items-center  mt-40">
      
      <div className="bg-zinc-300 w-80 rounded-2xl shadow-lg p-6 text-center 
                      hover:shadow-2xl 
                      transition-all duration-300">

        {/* Profile Image */}
        <img
          src={e.image}
          alt="Profile"
          className="w-24 h-24 mx-auto rounded-full border-4 border-gray-200 shadow-md"
        />

        {/* Name */}
        <h2 className="mt-4 text-xl font-semibold text-gray-800">
          {e.username}
        </h2>

        {/* Description */}
        <p className="mt-2 text-gray-500 text-sm">
          {e.description}
        </p>

        {/* Optional Button */}
      
      <button className="mt-4 px-4 py-2 bg-black text-white rounded-full 
                           hover:bg-gray-800 transition">
          Follow
        </button>

        <button onClick={()=>{
            deleteHandler()
        }} className="mt-4 px-4 py-2 bg-red-500 ml-3 text-white rounded-full 
                           hover:bg-red-800 transition">
          Delete
        </button>

       



      </div>

    </div>
  );
}