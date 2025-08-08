import React from "react";
import "./DoctorsList.css";

const doctors = [
  {
    name: "Dr. Ramesh Sharma",
    specialty: "Cardiologist",
    experience: "12 years",
    availability: "Mon - Fri",
    image: "https://via.placeholder.com/100" // Replace with real images later
  },
  {
    name: "Dr. Sneha Gupta",
    specialty: "Dermatologist",
    experience: "8 years",
    availability: "Tue - Sat",
    image: "https://via.placeholder.com/100"
  },
  {
    name: "Dr. Anil Verma",
    specialty: "Orthopedic",
    experience: "10 years",
    availability: "Mon - Thu",
    image: "https://via.placeholder.com/100"
  },
];

const DoctorsList = () => {
  return (
    <div className="doctor-list-container">
      <h2 className="doctor-list-title">Doctors List</h2>
      <div className="doctor-cards-grid">
        {doctors.map((doc, index) => (
          <div className="doctor-card" key={index}>
            <img src={doc.image} alt={doc.name} className="doctor-img" />
            <div className="doctor-info">
              <h3>{doc.name}</h3>
              <p><strong>Specialty:</strong> {doc.specialty}</p>
              <p><strong>Experience:</strong> {doc.experience}</p>
              <p><strong>Available:</strong> {doc.availability}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsList;
