import React, { useState } from "react";
import axios from "axios";
import "./AddNurse.css";

const AddNurse = () => {
  const [formData, setFormData] = useState({
    name: "",
    shift: "",
    phone: "",
    email: "",
    experience: "",
    department: "",
    address: "",
    password: ""
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/nurses/add", formData);
      alert("Nurse added successfully!");
      setFormData({
        name: "",
        shift: "",
        phone: "",
        email: "",
        experience: "",
        department: "",
        address: "",
        password: ""
      });
    } catch (err) {
      alert("Error adding nurse: " + err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="add-form-container">
      <h2>Add Nurse</h2>
      <hr />
      <form className="two-column-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nurse Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Shift</label>
          <input type="text" name="shift" value={formData.shift} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Experience</label>
          <input type="text" name="experience" value={formData.experience} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Department</label>
          <input type="text" name="department" value={formData.department} onChange={handleChange} required />
        </div>
        <div className="form-group full-width">
          <label>Address</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} required />
        </div>
        <div className="form-group full-width">
          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        </div>
        <button type="submit" className="submit-btn">Add Nurse</button>
      </form>
    </div>
  );
};

export default AddNurse;