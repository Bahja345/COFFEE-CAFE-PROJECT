import React from 'react'
import './Blog.css'
import blog1 from '../../assets/imge15.jpg'
import blog2 from '../../assets/imge15.jpg'
import blog3  from '../../assets/imge15.jpg'
const Blog = () => {
  return (
    <div className='h1' id="Blogs">
   
      <h1>OUR BLOGS </h1>
    
      
      <div className="cards row">
      <div className='card col-md-4'>
        <img src={blog1} alt="" width="100%" />
      <p>Wake Up Your Taste Buds with Our Tasty and Refreshing Coffee Blends
</p>
<p>By Admin / 21st May, 2021</p>
<p>Revitalize your senses with our delicious coffee blends. 

</p> 
<button class="btn">Read More</button>
    </div>
      <div className='card  col-md-4'>
        <img src={blog1} alt="" width="100%" />
      <p>Start Your Day Right with a Cup of Our Tasty and Refreshing Coffee
</p>
<p>By Admin / 21st May, 2021</p>
<p>"Kickstart your morning with our delicious, refreshing coffee blends."



</p>
<button class="btn">Read More</button>
    </div>
      <div className='card  col-md-4'>
        <img src={blog1} alt="" width="100%" />
      <p>Experience the Ultimate Coffee Refreshment
</p>
<p>By Admin / 21st May, 2021</p>
<p>Indulge in the ultimate coffee refreshment, anytime, anywhere.



</p>
<button class="btn">Read More</button>
    </div>
    </div>
    </div>

 


  
  )
}

export default Blog
