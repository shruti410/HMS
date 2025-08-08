import React, { useState } from 'react';
import './DrProfile.css';

const DrProfile = () => {
  const [formData, setFormData] = useState({
    fullName: 'Dr. Smith',
    specialization: 'Cardiology',
    email: 'drsmith@hospital.com',
    phone: '1234567890',
    schedule: [{ day: 'Monday', startTime: '09:00', endTime: '13:00' }],
    availabilityStatus: 'Available',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleScheduleChange = (index, field, value) => {
    const updated = [...formData.schedule];
    updated[index][field] = value;
    setFormData((prev) => ({ ...prev, schedule: updated }));
  };

  const addScheduleEntry = () => {
    setFormData((prev) => ({
      ...prev,
      schedule: [...prev.schedule, { day: '', startTime: '', endTime: '' }],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', formData);
    // You can send this data to a backend here.
  };

  return (
    <div className="form-wrapper">
      <form className="update-form" onSubmit={handleSubmit}>
        <h2>Update Doctor Profile</h2>

        <div className="form-content">
          {/* Left Side - Form */}
          <div className="form-left">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Specialization</label>
                <select
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Specialization</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="Psychiatry">Psychiatry</option>
                  <option value="General Surgery">General Surgery</option>
                  <option value="ENT">ENT</option>
                  <option value="Urology">Urology</option>
                  <option value="Radiology">Radiology</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label>Schedule</label>
            {formData.schedule.map((entry, index) => (
              <div className="schedule-entry" key={index}>
                <select
                  value={entry.day}
                  onChange={(e) =>
                    handleScheduleChange(index, 'day', e.target.value)
                  }
                >
                  <option value="">Day</option>
                  {[
                    'Monday',
                    'Tuesday',
                    'Wednesday',
                    'Thursday',
                    'Friday',
                    'Saturday',
                    'Sunday',
                  ].map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
                <input
                  type="time"
                  value={entry.startTime}
                  onChange={(e) =>
                    handleScheduleChange(index, 'startTime', e.target.value)
                  }
                />
                <input
                  type="time"
                  value={entry.endTime}
                  onChange={(e) =>
                    handleScheduleChange(index, 'endTime', e.target.value)
                  }
                />
              </div>
            ))}

            <button type="button" className="add-btn" onClick={addScheduleEntry}>
              + Add Schedule
            </button>

            <div className="form-row">
              <div className="form-group">
                <label>Availability</label>
                <select
                  name="availabilityStatus"
                  value={formData.availabilityStatus}
                  onChange={handleChange}
                >
                  <option value="Available">Available</option>
                  <option value="On Leave">On Leave</option>
                </select>
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Update Profile
            </button>
          </div>

          {/* Right Side - Profile Photo */}
          <div className="form-right">
            <div className="photo-box">
              <img
                src="https://via.placeholder.com/150"
                alt="Doctor"
              />
              <button type="button" className="upload-btn">
                Change Photo
              </button>
            </div>
          </div>
        </div>
      </form> 
    </div>
  );
};

export default DrProfile;
