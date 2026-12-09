//import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
//import Counter from './components/Counter'
import Login from './pages/Login'
//import UserInput from './components/UserInput'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import Home from './components/Home'
import Contact from './components/Contact'
import Crash from './pages/Crash'
import ErrorBoundary from './components/ErrorBoundary'
import Register from './pages/Register'

const App = () => {
  
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/contact"element={<Contact/>}/>
    </Routes>
    <div className="flex">
      <Sidebar/>
      <ErrorBoundary>
      <Routes >
        <Route path="/"element={<DashBoard/>}/>
         <Route path="/about"element={<About/>}/>
          <Route path="/student"element={<Students/>}/>
           <Route path="/setting"element={<Settings/>}/>
           <Route path="/register" element={<Register/>}/>
           <Route path="/crash"element={<Crash/>}/>
           <Route path="/login"element={<Login/>}/>

      </Routes>

      </ErrorBoundary>
      
      {/* <Counter/> */}
    
    </div>
    <Footer/>
    {/* <Login/>
    <UserInput/> */}
    </>
  )
}

export default App