import React from 'react'
import './App.css'
import Header from './Components/Header/Header'
import Products from './Components/Products/Products'
import Review from './Components/Review/Review'
import Blog from './Components/Blog/Blog'
import Contact from './Components/Contacts/Contact'
import About from './Components/About/About'
import Footer from './Components/Footer/Footer'
import Menu from './Components/Menu/Menu'
import { BrowserRouter,Routes ,Route } from 'react-router-dom'
import Home from './pages/Home'
import { LogsIcon } from 'lucide-react'
import Signup from './pages/Signup'
import Login from './pages/Login'



function App() {
  return (
    <>
        <Header /> 
      <About />
      <Menu />
      <Products />
      <Review />
      <Contact />
      <Blog />
      <Footer /> 
      {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
      
      </Routes>
      </BrowserRouter> */}
   

    </>


  )
}

export default App

