import React from 'react'
import Card from './Components/Card'



function App() {
  const users = [
    {name: 'tanjiro',
      banner:'https://i.pinimg.com/1200x/77/e5/c5/77e5c5b3543c4312a06d8279aa0add6a.jpg',
      pfp:'https://i.pinimg.com/1200x/43/d7/11/43d711d33feaa1fe5197b126379fc878.jpg',
    },
    {
      name:'nezuko',
      banner:'https://i.pinimg.com/1200x/77/e5/c5/77e5c5b3543c4312a06d8279aa0add6a.jpg',
      pfp: 'https://i.pinimg.com/736x/67/bb/f0/67bbf07d23ac8ac99e5ef846ee7ef068.jpg'
    },
    {
      name: 'inosuke',
      banner: 'https://i.pinimg.com/1200x/77/e5/c5/77e5c5b3543c4312a06d8279aa0add6a.jpg',
      pfp: 'https://i.pinimg.com/736x/b1/d6/df/b1d6df44dab7767ac4acf57f49d491bf.jpg'
    },
  ];

  return (
    <div className="h-screen gap-3  flex justify-evenly bg-zinc-400">
       {users.map((a,id)=>{
        return <Card
         
         name={a.name} 
         banner={a.banner}
         pfp={a.pfp}
           />
       })}
    </div>
  );
}

export default App
