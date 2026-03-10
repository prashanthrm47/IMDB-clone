import React from 'react'
import logo from '../images/Movie_logo.jpg'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex bg-mauve-30 shadow-xs space-x-8 items-center pl-3 py-2'>
        <img src={logo} className='w-[40px]' alt="logo" />
        <Link className='text-xl font-semibold text-blue-500' to='/'>Movies</Link>
        <Link className='text-xl font-semibold text-blue-500 ' to='/Watchlist'>Watchlist</Link>
    </div>
  )
}

export default Navbar