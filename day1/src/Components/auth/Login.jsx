import React, { useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './login.module.css';

const Login = () => {
  const refs = {
    email: useRef(),
    password: useRef(),
  };

  const [data, setData] = useState({ email: '', password: '' });

  const validate = (name, value) => {
    value = value.trim();
    if (!value) return `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
    if (name === 'email' && !/^\S+@\S+\.\S+$/.test(value)) return 'Invalid email format';
    if (name === 'password' && value.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const handleEnterKey = (e, fieldName) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const order = ['email', 'password'];
      const idx = order.indexOf(fieldName);
      const next = order[idx + 1];
      if (next) refs[next].current.focus();
      else handleSubmit();
    }
  };

  const handleSubmit = async () => {
    for (const name of Object.keys(data)) {
      const error = validate(name, data[name]);
      if (error) {
        alert(error);
        refs[name].current.focus();
        return;
      }
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }

      // Store token and role from backend
      localStorage.setItem("token", result.token);
      localStorage.setItem("role", result.role);

      alert("Login successful!");

      // Redirect based on role
      switch (result.role) {
        case "admin":
          window.location.href = "/admin";
          break;
        case "doctor":
          window.location.href = "/doctor/dashboard";
          break;
        case "nurse":
          window.location.href = "/nurse/dashboard";
          break;
        case "receptionist":
          window.location.href = "/reception/dashboard";
          break;
        case "patient":
          window.location.href = "/patient/dashboard";
          break;
        default:
          window.location.href = "/";
      }
    } catch (error) {
      alert("Login error: " + error.message);
    }
  };

  const handleChange = (e) => {
    setData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className={styles.login_container}>
      <div className={styles.login_form_container}>
        <div className={styles.left}>
          <form onSubmit={e => e.preventDefault()} className={styles.form_container}>
            <h1>Login</h1>

            <input
              ref={refs.email}
              id="login-email"
              name="email"
              type="email"
              placeholder="Email"
              value={data.email}
              onChange={handleChange}
              onKeyDown={e => handleEnterKey(e, 'email')}
              autoFocus
              className={styles.input}
            />

            <input
              ref={refs.password}
              id="login-password"
              name="password"
              type="password"
              placeholder="Password"
              value={data.password}
              onChange={handleChange}
              onKeyDown={e => handleEnterKey(e, 'password')}
              className={styles.input}
            />

            <button type="button" onClick={handleSubmit} className={styles.green_btn}>
              Sign In
            </button>
          </form>
        </div>
        <div className={styles.right}>
          <h1>New Here?</h1>
          <NavLink to="/register">
            <button type="button" className={styles.white_btn}>Sign Up</button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Login;

