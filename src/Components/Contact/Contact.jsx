import React, { useState } from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {

       const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "32a00c95-2f9b-48a6-8ea2-d6c8641e26b5");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      setResult("Error");
    }
  };

  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us a message <img src={msg_icon} alt="" /></h3>
            <p>  Feel free to reach out through contact form or find our contact information below.
                 Your feedback, questions, and suggestions are important to us as we strive to provide
                 exceptional service to our university community.</p>
            <ul>
                <li> <img src={mail_icon} alt="" />shreya2606patel@gmail.com</li>
                <li> <img src={phone_icon} alt="" />+91 79909 40784</li>
                <li> <img src={location_icon} alt="" />Mehsana, Gujarat <br />384001</li>
            </ul>
        </div>
        <div className="contact-col"> 
            <form onSubmit={onSubmit}>
                <label>Your name</label>
                <input type="text" name='name' placeholder='Enter Your name' required/>
                <label>Phone Number</label>
                <input type="tel" name='phone' placeholder='Enter your mobail number' required/>
                <label>Email</label>
                <input type="email" name='email' placeholder='Enter your email' required/>
                <label>Write your message here</label>
                <textarea name='message' rows='6'placeholder='Enter your message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit Now <img src={white_arrow} alt="" /></button>
            </form>
            <span>{result}</span>
        </div>
      
    </div>
  )
}

export default Contact
