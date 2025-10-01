import React from 'react'
import './Review.css'
import review1 from '../../assets/imge12.jpg'
import review2 from '../../assets/imge13.jpg'
import review3 from '../../assets/imge14.jpg'
import { Quote } from 'lucide-react'
const Review = () => {
  return (
    <div className='h1 ' >
       
      <h1>CUSTOMER'S REVIEW</h1>
      <div className="cards row">
       
      <div className='card col-md-4'>
        <div className='icons'>
      <Quote color= 'brown'/>
       </div>
             
          <p>I've been a loyal customer of this website for years and have never had a bad experience. Their coffee is consistently excellent and their customer service is always friendly and helpful. I highly recommend them to anyone who loves great coffee.
          </p>
           <img src={review1}  className='profile-imge' alt="profile" />
          <p>John Deo</p>
       
        </div>
        <div className='card col-md-4 '>
        <div className='icons'>
      <Quote color= 'brown'/>
       </div>
          <p>The selection of coffee on this website is amazing! They have everything from classic blends to unique single-origin options. I love being able to try new things and discover new favorites. Plus, their prices are very reasonable for the quality of coffee they offer.</p>
          <img src={review2}  className='profile-imge' alt="profile" />
          <p>John. S.</p>
        </div>
        <div className='card col-md-4 '>
          <div className='icons'>
      <Quote color= 'brown'/>
       </div>
          
          <p>I recently tried the Ethiopian Yirgacheffe coffee from this website and it was a game-changer. The flavor was so complex and delicious, it completely exceeded my expectations. I can't wait to try more of their blends.
          </p>
           <img src={review3} className='profile-imge' alt="profile" />
          <p>Emily P.</p>
        </div>
</div>
      </div>
    

       
  
  )
}

export default Review
