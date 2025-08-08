import React, { useState } from "react";
import axios from "axios";
import "./AddDoctor.css";

const AddDoctor = () => {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    city: "",
    department: "",
    address: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/doctors", formData);
      alert("Doctor added successfully");
      setFormData({
        name: "",
        dob: "",
        email: "",
        phone: "",
        city: "",
        department: "",
        address: "",
        password: "",
      });
    } catch (error) {
      alert("Error adding doctor: " + error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="add-form-container">
      <h2>Add Doctor</h2>
      <hr />
      <form className="two-column-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input name="name" type="text" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input name="dob" type="text" value={formData.dob} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input name="email" type="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input name="phone" type="text" value={formData.phone} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>City</label>
          <input name="city" type="text" value={formData.city} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Department</label>
          <input name="department" type="text" value={formData.department} onChange={handleChange} required />
        </div>

        <div className="form-group full-width">
          <label>Address</label>
          <input name="address" type="text" value={formData.address} onChange={handleChange} required />
        </div>

        <div className="form-group full-width">
          <label>Password</label>
          <input name="password" type="password" value={formData.password} onChange={handleChange} required />
        </div>

        <button type="submit" className="submit-btn">Add Doctor</button>
      </form>
    </div>
  );
};

export default AddDoctor;