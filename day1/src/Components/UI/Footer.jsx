import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <div style={{}}>
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column">
          <h4>DEPARTMENTS</h4>
          <ul>
            <li> Cardiology</li>
            <li>Neurology</li>
            <li> Nursing</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>PATIENT SERVICES</h4>
          <ul>
            <li>Book Appointment</li>
            <li>Medical Records</li>
            <li>Emergency Care</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>CONTACT US</h4>
          <ul>
            <li>Healthy Life Hospital</li>
            <li>123 Health Ave</li>
            <li>City, State 45678</li>
            <li>jishospital@gmail.com</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>SUPPORT</h4>
          <ul>
            <li>+91 12345 67890</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        

      </div>

      <div className="footer-bottom">
        © 2025 Healthy Life Hospital. All rights reserved.
      </div>
    </footer>
    </div>
  );
};

export default Footer;