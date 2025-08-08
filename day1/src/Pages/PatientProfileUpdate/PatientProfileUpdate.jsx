import React, { useState } from 'react';
import './PatientProfileUpdate.css';

const PatientProfileUpdate = () => {
  const [formData, setFormData] = useState({
    fullName: "Samir Dey",
    dob: "09-09-2005",
    gender: "Male",
    phone: "1234567891",
    email: "disco@example.com",
    city: "KOLKATA",
    state: "NY",
    zip: "700120",
    provider: "ABC Insurance",
    policyNumber: "INS123",
    emergencyName: "Jane Doe",
    emergencyPhone: "9876546161",
    medicalHistory: "Diabetes, Hypertension"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Patient Data:", formData);
    alert("Profile updated successfully!");
  };

  return (
    <div className="page-containers">
      <h2 className="form-title">Update Patient Profile</h2>

      <form onSubmit={handleSubmit} className="profile-form landscape">
        <div className="form-column">
          <label>
            Full Name:
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
          </label>
          <label>
            Date of Birth:
            <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
          </label>
          <label>
            Gender:
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Phone:
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
          </label>
          <label>
            Email:
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
          </label>
          <label>
            Medical History:
            <textarea name="medicalHistory" value={formData.medicalHistory} onChange={handleChange} />
          </label>
        </div>

        <div className="form-column">
          <label>
            City:
            <input type="text" name="city" value={formData.city} onChange={handleChange} />
          </label>
          <label>
            State:
            <input type="text" name="state" value={formData.state} onChange={handleChange} />
          </label>
          <label>
            Zip:
            <input type="text" name="zip" value={formData.zip} onChange={handleChange} />
          </label>
          <label>
            Insurance Provider:
            <input type="text" name="provider" value={formData.provider} onChange={handleChange} />
          </label>
          <label>
            Policy Number:
            <input type="text" name="policyNumber" value={formData.policyNumber} onChange={handleChange} />
          </label>
          <label>
            Emergency Contact Name:
            <input type="text" name="emergencyName" value={formData.emergencyName} onChange={handleChange} />
          </label>
          <label>
            Emergency Contact Phone:
            <input type="text" name="emergencyPhone" value={formData.emergencyPhone} onChange={handleChange} />
          </label>
        </div>

        <div className="form-row full-width">
          <button type="submit">Update Profile</button>
        </div>
      </form>
    </div>
  );
};

export default PatientProfileUpdate;
