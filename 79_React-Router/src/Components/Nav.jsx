import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex justify-between px-8 py-4 bg-pink-500 '>
        <Link to='/'>Navbar</Link>
        <div className='flex gap-8'>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/collection'>Collection</Link>
        </div>
    </div>
  )
}

export default Nav