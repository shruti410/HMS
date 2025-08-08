import React, { useState } from "react";
import axios from "axios";
import "./AddReceptionist.css";

const AddReceptionist = () => {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    city: "",
    shift: "",
    address: "",
    password: ""
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/receptionists/add", formData);
      alert("Receptionist added successfully!");
      setFormData({
        name: "",
        dob: "",
        email: "",
        phone: "",
        city: "",
        shift: "",
        address: "",
        password: ""
      });
    } catch (err) {
      alert("Error adding receptionist: " + err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="add-form-container">
      <h2>Add Receptionist</h2>
      <hr />
      <form className="two-column-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Receptionist Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Date of Birth</label>
          <input type="text" name="dob" value={formData.dob} onChange={handleChange} placeholder="DD-MM-YYYY" required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>City</label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Shift</label>
          <select name="shift" value={formData.shift} onChange={handleChange} required>
            <option value="">Select Shift</option>
            <option value="Morning">Morning</option>
            <option value="Evening">Evening</option>
          </select>
        </div>
        <div className="form-group full-width">
          <label>Address</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} required />
        </div>
        <div className="form-group full-width">
          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        </div>
        <button type="submit" className="submit-btn">Add Receptionist</button>
      </form>
    </div>
  );
};

export default AddReceptionist;