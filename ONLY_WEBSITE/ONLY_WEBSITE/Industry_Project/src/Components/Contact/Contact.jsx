import React from 'react'
import './Contact.css';
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'


function Contact() {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "51f6af86-c71a-4c41-94d7-acee6cb0c050");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      event.target.reset();
    }
  }
  return (
    <div id="contactus" className='contact container'>
      <div className="contact-col">
        <h3>Contact Us <img src={msg_icon} alt="msg-con" /></h3>
        <p>Have questions about our IT programs or want guidance on your tech career path? Reach out to us anytime! We’re here to help students, professionals, and enthusiasts achieve their goals in the world of technology.</p>
        <ul>
          <li><img src={mail_icon} alt="mail-icon" />info@techacademy.com</li>
          <li><img src={phone_icon} alt="phone-icon" />+1 987-654-3210</li>
          <li><img src={location_icon} alt="location" />123 Innovation Drive, Silicon Valley, CA 94043, USA</li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" name='name' placeholder='Enter Your Name' required/>
          <label>Phone Number</label>
          <input type="tel" name="Phone" placeholder='Enter Your Mobile Number' required />
          <label>Your Message</label>
          <textarea name="message" rows="6" placeholder='Enter Your Message' required></textarea>
          <button type='submit' className='btn dark-btn'>
            Submit Now <img src={white_arrow} alt="white-arrow" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact