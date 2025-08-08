import React from 'react';
import './Sidebar.css';

const Sidebar = ({ setPage }) => {
  return (
    <div className="sidebar">
      <h1>JIS@Hospital<br/><hr />Admin Panel</h1>
      <ul>
        <li onClick={() => setPage('booking')}>Latest Booking</li>
        <li onClick={() => setPage('appointments')}>Appointments</li>
        <li onClick={() => setPage('addDoctor')}>Add Doctor</li>
        <li onClick={() => setPage('addNurse')}>Add Nurse</li>
        <li onClick={() => setPage('addReceptionist')}>Add Receptionist</li>
        <li onClick={() => setPage('doctorsList')}>Doctors List</li>
      </ul>
    </div>
  );
};

export default Sidebar;
