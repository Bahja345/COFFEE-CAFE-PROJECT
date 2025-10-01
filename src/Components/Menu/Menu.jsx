import React from 'react'
import './Menu.css'
import menu1 from '../../assets/imge2.jpg'
import menu2 from '../../assets/imge4.jpg'
import menu3 from '../../assets/imge5.jpg'
import menu4 from '../../assets/imge6.jpg'
import menu5 from '../../assets/imge7.jpg'
import menu6 from '../../assets/imge9.jpg'

const Menu = () => {
  return (
    <div className='h1' id="Menu">
      <h1>OUR MENU</h1>
      <div className=' menu cards row'>      

        <div className='card col-md-4'>
           <img src={menu1}  className='profile-imge' alt="profile" />
          <h2>Americano</h2>
          <p>$15.99</p>
          <span class="price">$20.50</span> 
          <button className='btn' >Add to Cart</button>
        </div>
        <div className='card col-md-4'>
          <img src={menu2} className='profile-imge' alt="profile" />
          <h2>Cappucino</h2>
          <p>$15.99</p>
          <span class="price">$20.50</span> 
          <button className='btn' >Add to Cart</button>
        </div>

        <div className='card col-md-4'>
          <img src={menu3}  className='profile-imge'alt="profile" />
          <h2>Machiato</h2>
          <p>$15.99</p>
          <span class="price">$20.50</span> 
          <button  className='btn'>Add to Cart</button>
        </div>
      </div>
      <div className="cards row">
        <div className='card col-md-4'>
          <img src={menu4} className='profile-imge' alt="profile" />
          <h2>Espresso</h2>
          <p>$15.99</p>
          <span class="price">$20.50</span> 
          <button  className='btn'>Add to Cart</button>
        </div>

        <div className='card col-md-4'>
          <img src={menu5}  className='profile-imge' alt="profile" />
          <h2>Black Coffee</h2>
          <p>$15.99</p>
          <span class="price">$20.50</span>  
          <button className='btn'>Add to Cart</button>
        </div>

        <div className='card col-md-4'>
          <img src={menu5}  className='profile-imge' alt="profile" />
          <h2>Mocha</h2>
          <p>$15.99</p>
          <span class="price">$20.50</span> 
          <button className='btn' >Add to Cart</button>
        </div>  

      </div>
    </div>
  )
}

export default Menu
