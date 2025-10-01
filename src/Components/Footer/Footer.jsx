import React from 'react'
import './Footer.css'
import { Facebook } from 'lucide-react';
import { Twitter} from 'lucide-react';

import { Instagram} from 'lucide-react';
import { Linkedin} from 'lucide-react';
const Footer = () => {
  return (
   <div className='h1'>
<div className='footer'>
  <h1>Follow Us</h1>
  <div className='icons'>

        <Facebook/>

        <Twitter/>
        <Instagram/>
        <Linkedin/>
       
      </div>
      <div className='buttons'>
     
    
      <button className='btn2'>Home</button>
      <button className='btn2'>About</button>
      <button className='btn2'>Products</button>
      <button className='btn2'>Review</button>
      <button className='btn2'>Contact</button>
      <button className='btn2'>Blogs</button>
    
   </div>
   
      <div className='copywrite'>
       <p>Created By Bahja Abdiqadir | All Rights Reserved</p>
      </div>
</div>
    </div>
  
  )
}

export default Footer
