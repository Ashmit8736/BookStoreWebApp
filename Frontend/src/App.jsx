import React from 'react' 
import Home from './home/Home.jsx'
import Courses from './courses/Courses.jsx'
import Signup from './components/Signup.jsx'
import Contact from './components/Contact.jsx'
import About from './components/About.jsx'
import {Routes,Route, Navigate} from 'react-router-dom'
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthProvider.jsx'

const App = () => {
  const [authUser, setAuthUser] = useAuth();
console.log("Navbar Auth User:", authUser);
  return (
    <>
      {/* <Home/>
      <Course/> */}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/course' element= {authUser ? <Courses/> : <Navigate to="/signup"/>   }/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/about' element={<About/>}/>
      </Routes>
      <Toaster />
    </>

  )
}

export default App