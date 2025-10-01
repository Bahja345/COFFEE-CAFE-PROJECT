import React from 'react'
import './About.css'
import imge3 from '../../assets/imge3.jpg'
const About = () => {
  return (
    <div className='h1' id="About">
      <h1>ABOUT US</h1>
      <div className='about row'>
        <div className="col-md-6">
          <img src={imge3} alt="" width="100%" />
        </div>
        <div className="col-md-6">
          <div>
            <p style={{ fontWeight: 'bold' }}>What Makes Our Coffee Special?</p>
            <p>Coffee is more than just a drink; it's a way of life. With its rich aroma and robust flavor, coffee has been a daily ritual for millions of people around the world for centuries. From the exotic blends of South America to the bold flavors of Africa, coffee has a diverse range of tastes and styles to suit every palate.
              Whether you're a coffee connoisseur or just starting your journey into the world of coffee, we have something for everyone. Our website is designed to offer an immersive and interactive coffee experience, with informative articles, brewing tips, and videos to help you get the most out of your coffee.
            </p>
            <button class="btn">Learn More</button>
          </div>
        </div>
      </div>
    </div>

  )
}

export default About
