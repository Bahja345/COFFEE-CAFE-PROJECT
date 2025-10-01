import React from 'react'
import './Contact.css'
const Contact = () => {
  return (


    <div className='h1' id="Contact">
      <h1>CONTACT US</h1>
      <div className="cards row">
        <div className='contact col-md-6'>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.3586905214!2d36.682579697185325!3d-1.302860280114727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi!5e0!3m2!1sen!2ske!4v1759086335328!5m2!1sen!2ske" width="600" height="450" 
          
           allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
</div>
        <div className='card  col-md-6'>
          <form className='form bg-dark -text-white'>
            <h1>GET IN TOUCH</h1>

            <input type="text" placeholder='Full Name' />
            <input type="email" placeholder='Email' />
            <input type="text" placeholder='phone number' />

            <button className='btn'>Send Message</button>
          </form>

        </div>
      </div>
    </div>

  )
}

export default Contact
