import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-screen h-20 bg-purple-950 flex  md:gap-138'>
      <div className='h-20 w-40  ml-1  md:w-80 flex items-center md:justify-center gap-1 md:gap-4'>
        <div className='h-16 w-16  bg-[url(/react-3.png)] bg-center bg-cover animate-spin  '></div>
        <div className='h-16 w-20  font-bold text-white text-center underline md:text-3xl flex items-center justify-center md:h-16 md:w-40'><h1>React SPA</h1></div>
      </div>
      <div className='h-20 w-50 md:w-120   flex items-center justify-around'>
        <Link className='text-white md:underline' to="/">Home</Link>
        <Link className='text-white md:underline ' to="/about">About</Link>
        <Link className='text-white md:underline' to="/contact">Contact</Link>
      </div>
    </div>
  )
}

export default Navbar