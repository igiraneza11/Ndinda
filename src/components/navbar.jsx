import React from 'react'
import { Link } from 'react-router-dom';
import { FaTwitter } from "react-icons/fa";


function Navbar() {
  return (
      
     <header className="bg-gradient-to-r from-blue-500 to-blue-700 text-white font-sans flex justify-between items-center p-6">
      <div className='flex items-center'>
        <img src="/images/logo.png" alt="Logo" className="w-8 h-8 rounded mr-3" />
       <h1 className="text-2xl font-bold">NDINDABAHIZIEM LTD </h1>
       </div>
        <nav className="space-x-6 hidden md:flex">
          <ul className="flex space-x-6">
          <li className="hover:underline"><Link to={'/'}> Home</Link></li>
          <li className="hover:underline"><Link to={'about'}> About</Link></li>
          <li className="hover:underline"><Link to={'service'}> Services</Link></li>
          <li className="hover:underline"><Link to={'certificates'}> Certification</Link></li>
          <li className="hover:underline"><Link to={'contact'}> Contact</Link></li>
          <li className="hover:underline"><Link to={'faq'}> Faq</Link></li>
          </ul>
        </nav>
        {/* <div className="flex items-center gap-2">
          <FaTwitter />
          <span className="text-sm">152300</span>
        </div> */}
      </header>
  )
}

export default Navbar;
