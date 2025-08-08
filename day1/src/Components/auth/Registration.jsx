import React, { useState } from 'react';
import axios from 'axios';
import "./Regis.module.css";

const Registration = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    password: '',
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/Registration', formData);
      alert(res.data.message);
    } catch (err) {
  console.error('Signup Error:', err);

  if (err.response && err.response.data && err.response.data.message) {
    alert(`Sign up failed: ${err.response.data.message}`);
  } else if (err.request) {
    alert('No response from server. Check if backend is running.');
  } else {
    alert(`Unexpected error: ${err.message}`);
  }
}
  };

  return (
    <form onSubmit={handleSignup}>
      <h2>Sign up</h2>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" type="email" onChange={handleChange} required />
      <input name="age" placeholder="Age" type="number" onChange={handleChange} />
      <input name="gender" placeholder="Gender" onChange={handleChange} />
      <input name="password" placeholder="Password" type="password" onChange={handleChange} required />
      <button type="submit">Sign Up</button>
    </form>
  );
};

export default Registration;