import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './Myprofile.css';
import PatientProfileUpdate from '../PatientProfileUpdate/PatientProfileUpdate';

const Myprofile = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-container">
      <button
        className="sidebar-toggle"
        onClick={() => setSidebarOpen(prev => !prev)}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      {/* Overlay layer */}
      {sidebarOpen && (
        <div
          className="overlay visible"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className={`side-dashboard ${sidebarOpen ? 'open' : ''}`}>
        <h2 className="dashboard-title">Dashboard</h2>
        <ul className="dashboard-menu">
          <li>
            <NavLink
              to="/update"
              className={({ isActive }) => (isActive ? 'active-link' : '')}
            >
              Update Profile
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-appointments"
              className={({ isActive }) => (isActive ? 'active-link' : '')}
            >
              My Appointment
            </NavLink>
          </li>
        </ul>
      </div>

      <div
        className="dashboard-content"
        onClick={() => sidebarOpen && setSidebarOpen(false)}
      >
        <Outlet />
        <PatientProfileUpdate />
        
      </div>
    </div>
  );
};

export default Myprofile;
