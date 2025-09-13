import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-page">
      <h2>Get in Touch with Shrubliss</h2>
      <p className="intro-text">
        Whether you have a question, want to know more about our products, or need assistance, we’re here to help. At Shrubliss, we value your experience and are committed to providing exceptional customer service.
      </p>

      <div className="contact-image-container">
        <img
          src="https://source.unsplash.com/800x400/?customer-service"
          
          className="contact-image"
        />
      </div>

      <div className="contact-info">
        <h3>Our Office</h3>
        <p>
          Shrubliss Headquarters, 123 Luxe Avenue, <br />
          Bandra, Mumbai, India
        </p>
        <p>Phone: +91 90043 27315</p>
        <p>Email: support@shrubliss.com</p>
      </div>

      <div className="social-media-links">
        <h3>Follow Us</h3>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href="https://www.instagram.com/divyanshu5870?igsh=aW14a202NDVndGdu" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
        <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </div>
  );
}

export default Contact;




