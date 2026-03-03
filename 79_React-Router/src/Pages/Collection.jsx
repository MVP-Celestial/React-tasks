import React from 'react'
import { Link } from 'react-router-dom'

const Collection = () => {
  return (
    <div className='flex items-center justify-center mt-50 gap-5 text-purple-500 text-2xl'>
        <Link to='/collection/men'>Men</Link>
        <Link to='/collection/women'>Women</Link>
        </div>
  )
}

export default Collection