import React from 'react'

function Card({name,banner,pfp}) {

  // console.log(props)
  return (
    <div >
        <div className=' min-h-screen w-full flex justify-center items-center '>
      <div className="card w-70 h-95 bg-white rounded-md">

        <div className="banner  p-1.5 relative ">
          <img className='rounded-md h-30 w-full object-cover ' src={banner} alt="" />

          <div className="profile w-18 h-18 bg-pink-500 absolute -bottom-8 left-10 rounded-full border-3 border-white overflow-hidden ">
            <img className='' src={pfp} alt="" />
          </div>

        </div>


          <div className='details h-20 w-40 mt-10 pl-2 '>
            <h1 className='font-semibold text-6'>{name}</h1>
            <p className='text-[10px] text-zinc-600'>From the demon slayer corp <br />to slay.</p>
          </div>

          <div className="info grid grid-cols-3 ">
            <div className="likes p-3 w-full  border border-zinc-400 flex flex-col items-center">
              <h1>71.9k</h1>
              <p>Likes</p>
            </div>
            <div className="likes  p-3 w-full  border border-zinc-400 flex flex-col items-center">
              <h1>828 </h1>
              <p>Posts</p>
            </div>
            <div className="likes  p-3 w-full  border border-zinc-400 flex flex-col items-center">
              <h1>342.9k</h1>
              <p>views</p>
            </div>
            <div className="likes  p-3 w-full h-14    border border-zinc-400 flex  items-center    justify-center">
              <h1>X</h1>
              
            </div>
            
            <div className="likes  p-3 w-full    border border-zinc-400 flex  items-center    justify-center">
              <h1>X</h1>
              
            </div>

            <div className="likes  p-3 w-full    border border-zinc-400 flex  items-center    justify-center">
              <h1>X</h1>
              
            </div>
            
          </div>


      </div>
      

      
      

    </div>
    </div>
  )
}

export default Card