import React from 'react'
import './Product.css'
import product1 from '../../assets/imge9.jpg'
import product2 from '../../assets/imge10.jpg'
import product3 from '../../assets/imge11.jpg'
import { FaShoppingCart } from 'react-icons/fa'
import { FaHeart } from 'react-icons/fa'
import { FaEye } from 'react-icons/fa'
import { FaStar } from 'react-icons/fa'
import { FaStarHalf } from 'react-icons/fa'



const Products = () => {
  return (
    <div className='h1' id="products">
      <div>
        <h1 >OUR PRODUCTS</h1>
        <div className="cards row">
          <div class='card col-md-4'>
            <div className='icons'>
          <FaShoppingCart />
          <FaHeart/>
          <FaEye/>
            
             </div>
            <img src={product1} alt="" />
            <h2>Espresso</h2>
            <div className='stars'>
            <FaStar color='brown'  />
            <FaStar  color='brown' />
            <FaStar  color='brown' />
            <FaStar  color='brown' />
           <FaStarHalf color='brown' />
          
            </div>
            <p>$15.99 <span class="price">$20.50</span> </p>
           
            </div>
           

          <div class='card col-md-4'>
            <div className='icons'>
              <FaShoppingCart />
          <FaHeart/>
          <FaEye/>
            
            
             
             </div>
            <img src={product2}alt="" />
            <h2>Calumbia Fresh Coffee</h2>
            <div className='stars'>
            <FaStar color='brown' />
            <FaStar  color='brown' />
            <FaStar  color='brown' />
            <FaStar  color='brown' />
           <FaStarHalf color='brown' />
          
            </div>
            <p>$15.99  <span class="price">$20.50</span></p>
   
          </div>
          <div class='card col-md-4'>
            <div className='icons'>
              <FaShoppingCart />
          <FaHeart/>
          <FaEye/>
            
            
            
             </div>
            <img src={product3} alt="" />
            <h2>Peru Fresh Coffee</h2>
             <div className='stars'>
            <FaStar color='brown' />
            <FaStar  color='brown' />
            <FaStar  color='brown' />
            <FaStar  color='brown' />
            <FaStarHalf color='brown' />
          
            </div>
            <p>$15.99 <span class="price">$20.50</span> </p>
    
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
