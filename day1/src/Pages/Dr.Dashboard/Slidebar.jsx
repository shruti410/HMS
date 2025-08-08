import { NavLink,Outlet } from 'react-router-dom';
import './All.css';
import Appointment from './Appointment';
import DrProfile from '../Doctors/DrProfile';
export default function Slidebar() {
  return (
    <div className="sidebar">
      <h1>Dashboard</h1>
      <nav>
        <NavLink to="/dashboard/update">Update Profile</NavLink>
        <NavLink to="/dashboards/appointments">Appointments</NavLink>
      </nav>
       {/* <div className="dashboards-content">
        <Outlet /> {/* This will render the selected sub-route's component */}
        {/* Or you can add default content here if not using nested routing */}
        {/* <Appointment />
      </div> */} 
      {/* <div className="dashboards-content">
        <Outlet/>
        <Appointment />
      </div> */}
    </div>
  );
}