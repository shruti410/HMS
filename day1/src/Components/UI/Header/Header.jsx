import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../Header/header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn") === "true";
    const userRole = localStorage.getItem("role") || "";
    setIsLoggedIn(loginStatus);
    setRole(userRole);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setRole("");
    navigate("/login");
  };

  return (
    <header>
      <nav className="nav">
        <h2 className="logo">JIS@Hospital</h2>

        <div className={`menu-toggle ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`link ${menuOpen ? 'active' : ''}`}>
          <li><NavLink to="/">Home</NavLink></li>

          {/* Universal routes */}
          <li><NavLink to="/service">Services</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>

          {/* Role-specific links */}
          {role === "admin" && (
            <>
              <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
            </>
          )}

          {role === "doctor" && (
            <>
              {/* <li><NavLink to="/doctor/profile">Profile</NavLink></li> */}
              <li><NavLink to="/doctor/dashboard">Dashboard</NavLink></li>
            </>
          )}

          {role === "receptionist" && (
            <>
              {/* <li><NavLink to="/reception/appointments">Manage Appointments</NavLink></li> */}
              <li><NavLink to="/reception/dashboard">Dashboard</NavLink></li>
            </>
          )}

          {role === "patient" && (
            <>
              <li><NavLink to="/searchdoctor">Doctors</NavLink></li>
              <li><NavLink to="/patient/myprofile">My Profile</NavLink></li>
            </>
          )}
          {role === "nurse" && (
            <>
              <li><NavLink to="/nurse/profile">My Profile</NavLink></li>
              <li><NavLink to="/tasks">Tasks</NavLink></li>
            </>
          )}

          {/* Login / Logout */}
          {!isLoggedIn ? (
            <li><NavLink to="/login"><button className="btn">LOG-IN</button></NavLink></li>
          ) : (
            <li><button className="btn" onClick={handleLogout}>LOG-OUT</button></li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
