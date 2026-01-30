import React from 'react' 
import Home from './home/Home.jsx'
import Courses from './courses/Courses.jsx'
import Signup from './components/signup.jsx'
import Contact from './components/Contact.jsx'
import About from './components/About.jsx'
import {Routes,Route} from 'react-router-dom'

const App = () => {
  return (
    <>
      {/* <Home/>
      <Course/> */}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/course' element={<Courses/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/about' element={<About/>}/>
      </Routes>
    </>

  )
}

export default App