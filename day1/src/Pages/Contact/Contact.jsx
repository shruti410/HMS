import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-info">
        <h1>Contact Us</h1>
        <p><strong>Address:</strong> 123 JIS Hospital Road, Kolkata, India</p>
        <p><strong>Phone:</strong> +91 9876543210</p>
        <p><strong>Email:</strong> jishospital@gmail.com</p>
      </div>

      <div className="map-container">
        <iframe
          title="hospital-map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.9612260886824!2d88.36389587407592!3d22.5749715328538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277f182ba54a3%3A0x32e26b445ef06626!2sMedical%20College%20Kolkata!5e0!3m2!1sen!2sin!4v1721802412345!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
