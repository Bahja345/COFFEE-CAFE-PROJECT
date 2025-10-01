import React, { useState } from 'react'
import './Header.css'
import { Search, Section } from 'lucide-react';
import logo from '../../assets/logo.png'
import bgImge from '../../assets/imge1.jpeg'


import { FaCartPlus } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FaBars } from "react-icons/fa6"



const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className='custom-navbar' id="Home">
    
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <img src={logo} alt="Logo" width="70" height="70" className="d-inline-block align-top" />
           
              </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <FaBars />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto ">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#Home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active " href="#Menu">Menu</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="#About">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="#Blogs">Blogs</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="#Contact">Contact</a>
              </li>
               <li className="nav-item">
                <a className="nav-link" href="#">
                 
                 
                
                  <CiSearch color='white'/>
                   <FaCartPlus color='white'  width="100" />
                 
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

   

     
      <div className='header'>
    

      <h1>FRESH COFFEE IN THE MORNING</h1>   <br/>   
     
     <p>The Perfect Brew: Discover the Rich  and Flavorful <br />  World of Coffee with Our Expertly Roasted Beans <br /> and Blends.
<br/>
 <button className='btn'>Get Yours Now</button>




      </p>
</div>
    </div>

  )
}

export default Header
