import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='sticky top-0'>
        <nav className="bg-gray-800 p-4 flex justify-Center items-center ">
            <div></div>
            <div className="container mx-auto flex justify-center items-center">
                <Link className="text-white mr-4" to="/">Home</Link>
                <Link className='text-white mr-4' to="/Products">Products</Link>
                <Link className='text-white mr-4' to="/Contact">Contact Us</Link>
                <Link className='text-white mr-4' to="/About">About Us</Link>
            </div>
        </nav>
    </div>
  )
}

export default Navbar