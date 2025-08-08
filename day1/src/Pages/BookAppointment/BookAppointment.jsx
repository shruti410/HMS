import React, { useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import './BookAppointment.css';

const BookAppointment = () => {
  const { doctorName } = useParams();
  const { state } = useLocation();

  const doctor = state || {
    name: decodeURIComponent(doctorName),
    specialty: "Not available",
    qualifications: "Not available",
    img: null,
  };

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    symptoms: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const { date, time, symptoms } = formData;

    if (!date || !time) {
      alert('Please fill in both date and time.');
      return;
    }

    alert(
      `Appointment booked!\n` +
      `Doctor: ${doctor.name}\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      `Symptoms: ${symptoms || 'None'}`
    );

    // Reset form
    setFormData({ date: '', time: '', symptoms: '' });

    // Optionally, send to backend here
  };

  return (
    <div className="appointment-container">
      <div className="doctor-info">
        {doctor.img && <img src={doctor.img} alt={doctor.name} />}
        <h2>{doctor.name}</h2>
        <p><strong>Specialty:</strong> {doctor.specialty}</p>
        <p><strong>Qualifications:</strong> {doctor.qualifications}</p>
        <p><strong>Experience:</strong> {doctor.experience}</p>
      </div>

      <form onSubmit={handleSubmit} className="appointment-form">
        <h3>Appointment for {doctor.name}</h3>

        <label htmlFor="date">Date:</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          min={new Date().toISOString().split('T')[0]}
        />

        <label htmlFor="time">Time:</label>
        <input
          type="time"
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />

        <label htmlFor="symptoms">Symptoms (optional):</label>
        <textarea
          id="symptoms"
          name="symptoms"
          value={formData.symptoms}
          onChange={handleChange}
          placeholder="Describe your symptoms..."
        />

        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
};

export default BookAppointment;
