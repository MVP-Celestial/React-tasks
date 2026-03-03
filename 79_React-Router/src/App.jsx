import React from 'react'
import Home from './Pages/Home'
import About from './Pages/About'
import { Route, Routes } from 'react-router-dom'
import Nav from './Components/Nav'
import Collection from './Pages/Collection'
import Men from './Components/Men'
import Notfound from './Pages/Notfound'
import Women from './Components/Women'

const App = () => {
  return (
    
    <div className=''>

      <Nav/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/collection' element={<Collection/>} />
        <Route path='/collection/men' element={<Men/>} />
        <Route path='*' element={<Notfound/>} />
        <Route path='/collection/women' element={<Women/>} />
      </Routes>
    </div>
    
    
  )
}

export default App