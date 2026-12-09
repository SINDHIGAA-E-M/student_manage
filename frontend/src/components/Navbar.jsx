//import React from "react"
import { Link } from "react-router-dom"


const Navbar = () => {
  return (

    <nav className="bg-blue-500-text-xl">
        <h1 className="text-xl font-bold text-center ">STUDENT MANAGEMENT SYSTEM</h1>
        <Link to="/" className="text-xl font-bold rounded">Home</Link>
        <Link to="/contact" className=" text-xl font-bold rounded"> Contact</Link>
        <Link to="/register" className="p-2 rounded-md hover:bg-blue-500">
          Register
        </Link>
        <Link to="/login" className="p-2 rounded-md hover:bg-blue-500">
          Login
        </Link>

 


    </nav>
  )
}

export default Navbar