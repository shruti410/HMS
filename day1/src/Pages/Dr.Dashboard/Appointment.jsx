import React, { useState } from 'react';
import './All.css';

export default function Appointment() {
  const doctorName = "Dr. Richard James";

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patient: "Amit Kumar",
      age: 45,
      phone: "9876543210",
      medicalHistory: "Hypertension, allergic to penicillin",
      date: "2024-08-01",
      time: "10:00 AM",
      doctor: doctorName,
      status: ""
    },
    {
      id: 2,
      patient: "Sita Roy",
      age: 38,
      phone: "9123456789",
      medicalHistory: "Type‑2 Diabetes",
      date: "2024-08-02",
      time: "11:30 AM",
      doctor: doctorName,
      status: "Completed"
    },
    {
      id: 3,
      patient: "Rahul Sharma",
      age: 29,
      phone: "9988776655",
      medicalHistory: "Asthma (uses inhaler occasionally)",
      date: "2024-08-03",
      time: "09:00 AM",
      doctor: doctorName,
      status: "Cancelled"
    },
    {
      id: 4,
      patient: "Pooja Mehta",
      age: 52,
      phone: "9012345678",
      medicalHistory: "High cholesterol, on statins",
      date: "2024-08-04",
      time: "03:00 PM",
      doctor: doctorName,
      status: ""
    }
  ]);

  const [visibleDetails, setVisibleDetails] = useState({});

  const toggleDetails = id => {
    setVisibleDetails(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleStatus = id => {
    setAppointments(prev =>
      prev.map(a =>
        a.id === id
          ? {
              ...a,
              status:
                a.status === "Completed"
                  ? "Cancelled"
                  : a.status === "Cancelled"
                  ? "Completed"
                  : "Completed"
            }
          : a
      )
    );
  };

  return (
    <div className="content">
      <h2>Appointments for {doctorName}</h2>
      <ul className="booking-list">
        {appointments.map(app => (
          <li key={app.id} className="booking-item">
            <div>
              <p><strong>Patient:</strong> {app.patient}</p>
              <p><strong>Date:</strong> {app.date}</p>
              <p><strong>Time:</strong> {app.time}</p>
              <button onClick={() => toggleDetails(app.id)} className="details-button">
                {visibleDetails[app.id] ? "Hide Details" : "Show Details"}
              </button>
              {visibleDetails[app.id] && (
                <div className="patient-details">
                  <p><strong>Age:</strong> {app.age}</p>
                  <p><strong>Phone:</strong> {app.phone}</p>
                  <p><strong>Medical History:</strong> {app.medicalHistory}</p>
                </div>
              )}
            </div>
            <button
              onClick={() => toggleStatus(app.id)}
              className={`status-button ${
                app.status === "Cancelled"
                  ? "cancelled"
                  : app.status === "Completed"
                  ? "completed"
                  : "neutral"
              }`}
            >
              {app.status || "Mark Completed"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
