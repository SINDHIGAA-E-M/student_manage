//import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-48 h-108 bg-gray-200 p-5 flex flex-col">
      <h2 className="font-bold">Menu</h2>
      <Link to="/" className="mt-3 text-yellow-800">DashBoard</Link>
      <Link to="/about" className="mt-3 text-yellow-400">About</Link>
      <Link to="/student" className="mt-3 text-blue-600">Student</Link>
      <Link to="/setting" className="mt-3 text-red-500">Settings</Link>
      <Link to="/crash" className="mt-3 text-red-800">Crash Test</Link>
    
      

    </div>
  )
}

export default Sidebar