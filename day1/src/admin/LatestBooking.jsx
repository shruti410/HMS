import React from 'react';
import './LatestBooking.css';

const LatestBooking = () => {
  return (
    <div className="content">
      <h2>Latest Bookings</h2>
      <div className="booking-card">
        <p><strong>Dr. Ramesh</strong></p>
        <p>Specialist: Cardiologist</p>
        <button className="join">Join</button>
        <button className="cancel">Cancel</button>
      </div>
    </div>
  );
};

export default LatestBooking;
