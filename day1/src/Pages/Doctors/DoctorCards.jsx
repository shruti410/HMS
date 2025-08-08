import React, { useState } from "react";
import "./DoctorCards.css";
import { NavLink } from "react-router-dom";

const doctors = [
  {
    name: "Dr. Dharampal Mehta",
    specialty: "Cardiologist",
    qualification: "MBBS, MD, DM (Cardiology)",
    experience: "12 years",
    description: "Expert in interventional cardiology and angioplasty.",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
  },
  {
    name: "Dr. Rina Sharma",
    specialty: "Cardiologist",
    qualification: "MBBS, DNB (Cardiology)",
    experience: "9 years",
    description: "Specialist in heart failure and pacemaker therapy.",
    img: "https://randomuser.me/api/portraits/women/11.jpg",
  },
  {
    name: "Dr. Aisha Khan",
    specialty: "Orthopedic Surgeon",
    qualification: "MBBS, MS (Orthopedics)",
    experience: "10 years",
    description: "Specialist in joint replacement and sports injuries.",
    img: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    name: "Dr. Saikat Patel",
    specialty: "Orthopedic Surgeon",
    qualification: "MBBS, DNB (Orthopedics)",
    experience: "8 years",
    description: "Expert in spinal surgeries and trauma care.",
    img: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    name: "Dr. Meera Iyer",
    specialty: "Neurologist",
    qualification: "MD, DM (Neurology)",
    experience: "11 years",
    description: "Specialist in movement disorders and headaches.",
    img: "https://randomuser.me/api/portraits/women/13.jpg",
  },
  {
    name: "Dr. Suprativ Bansal",
    specialty: "Neurologist",
    qualification: "MD, DM (Neurology)",
    experience: "15 years",
    description: "Experienced in treating epilepsy and stroke.",
    img: "https://randomuser.me/api/portraits/men/13.jpg",
  },
  {
    name: "Dr. Rakesh Rao",
    specialty: "Psychiatrist",
    qualification: "MBBS, MD (Psychiatry)",
    experience: "13 years",
    description: "Focused on adult mental health and therapy.",
    img: "https://randomuser.me/api/portraits/men/14.jpg",
  },
  {
    name: "Dr. Sana Verma",
    specialty: "Psychiatrist",
    qualification: "MBBS, DPM",
    experience: "7 years",
    description: "Specialist in child and adolescent psychiatry.",
    img: "https://randomuser.me/api/portraits/women/14.jpg",
  },
  {
    name: "Dr. Kavita Desai",
    specialty: "Pediatrician",
    qualification: "MBBS, MD (Pediatrics)",
    experience: "14 years",
    description: "Newborn care and childhood vaccinations expert.",
    img: "https://randomuser.me/api/portraits/women/15.jpg",
  },
  {
    name: "Dr. Samir Gupta",
    specialty: "Pediatrician",
    qualification: "MBBS, DCH",
    experience: "9 years",
    description: "Specialist in growth, development and nutrition.",
    img: "https://randomuser.me/api/portraits/men/15.jpg",
  },
  {
    name: "Dr. Pooja Nair",
    specialty: "OBGYN",
    qualification: "MBBS, MS (Obstetrics & Gynecology)",
    experience: "15 years",
    description: "Expert in high-risk pregnancy and infertility.",
    img: "https://randomuser.me/api/portraits/women/16.jpg",
  },
  {
    name: "Dr. Latika Bose",
    specialty: "OBGYN",
    qualification: "MBBS, DGO",
    experience: "10 years",
    description: "Focuses on laparoscopic gyne surgeries and PCOS.",
    img: "https://randomuser.me/api/portraits/women/17.jpg",
  },
  {
    name: "Dr. Sameer Salvi",
    specialty: "Anesthesiologist",
    qualification: "MBBS, MD (Anesthesiology)",
    experience: "11 years",
    description: "Pain management and critical surgery support.",
    img: "https://randomuser.me/api/portraits/men/16.jpg",
  },
  {
    name: "Dr. Grace Peter",
    specialty: "Anesthesiologist",
    qualification: "MBBS, DA",
    experience: "8 years",
    description: "Cardiac anesthesia and intensive care specialist.",
    img: "https://randomuser.me/api/portraits/women/18.jpg",
  },
  {
    name: "Dr. Sourav Kamat",
    specialty: "Radiologist",
    qualification: "MBBS, MD (Radiology)",
    experience: "13 years",
    description: "MRI and CT imaging interpretation expert.",
    img: "https://randomuser.me/api/portraits/men/17.jpg",
  },
  {
    name: "Dr. Neha Saxena",
    specialty: "Radiologist",
    qualification: "MBBS, DMRD",
    experience: "10 years",
    description: "Focuses on ultrasound and interventional imaging.",
    img: "https://randomuser.me/api/portraits/women/19.jpg",
  },
  {
    name: "Dr. Tarun Singh",
    specialty: "Emergency Physician",
    qualification: "MBBS, MEM",
    experience: "9 years",
    description: "Handles trauma, poisoning, and emergency resuscitation.",
    img: "https://randomuser.me/api/portraits/men/18.jpg",
  },
  {
    name: "Dr. Alka Sood",
    specialty: "Emergency Physician",
    qualification: "MBBS, MD (Emergency Medicine)",
    experience: "7 years",
    description: "Experienced in critical care and rapid response.",
    img: "https://randomuser.me/api/portraits/women/20.jpg",
  },
];

// Group doctors by specialty
const groupedDoctors = doctors.reduce((acc, doctor) => {
  const { specialty } = doctor;
  if (!acc[specialty]) acc[specialty] = [];
  acc[specialty].push(doctor);
  return acc;
}, {});

const DoctorCards = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const specialties = ["All", ...Object.keys(groupedDoctors)];

  const handleSpecialtyChange = (e) => {
    setSelectedSpecialty(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  return (
    <div className="doctor-container">
      {/* Filter Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          marginBottom: "30px",
          gap: "10px",
        }}
      >
        {/* Specialty Filter */}
        <div>
          <label htmlFor="specialtyFilter" style={{ marginRight: "10px", fontWeight: 600 }}>
            Filter by Specialty:
          </label>
          <select
            id="specialtyFilter"
            onChange={handleSpecialtyChange}
            value={selectedSpecialty}
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "0.95rem",
            }}
          >
            {specialties.map((spec, idx) => (
              <option key={idx} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>

        {/* Search Box */}
        <div>
          <input
            type="text"
            placeholder="Search by name or keyword..."
            onChange={handleSearchChange}
            value={searchTerm}
            className="search-bar"
            
          />
        </div>
      </div>

      {/* Doctor Cards */}
      {Object.entries(groupedDoctors).map(([specialty, docs]) => {
        if (selectedSpecialty !== "All" && selectedSpecialty !== specialty) {
          return null;
        }

        // search filter
        const filteredDocs = docs.filter((doc) => {
          const searchIn = `${doc.name} ${doc.description} ${doc.specialty}`.toLowerCase();
          return searchIn.includes(searchTerm);
        });

        if (filteredDocs.length === 0) return null;

        return (
          <div key={specialty} className="specialty-section">
            <h2 className="specialty-title">{specialty}</h2>
            <div className="card-grid">
              {filteredDocs.map((doc, idx) => (
                <div key={idx} className="doctor-card">
                  <img src={doc.img} alt={doc.name} className="doctor-img" />
                  <h3 className="doctor-name">{doc.name}</h3>
                  <p className="doctor-qualification">
                    <strong>Qualification</strong> {doc.qualification}
                  </p>
                  <p className="doctor-experience">
                    <strong>Experience</strong> {doc.experience}
                  </p>
                  <p className="doctor-description">"{doc.description}"</p>
                   <NavLink
                  to={`/bookappointment/${encodeURIComponent(doc.name)}`}
                  state={{
                    name: doc.name,
                    specialty: doc.specialty,
                    qualifications: doc.qualification,
                    experience:doc.experience,
                    img: doc.img,
                    
                  }}
                >
                  <button className="appointment-btn">Book Appointment</button>
                </NavLink>
                
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DoctorCards;
// name: "Dr. Alka Sood",
//     specialty: "Emergency Physician",
//     qualification: "MBBS, MD (Emergency Medicine)",
//     experience: "7 years",
//     description: "Experienced in critical care and rapid response.",
//     img: "https://randomuser.me/api/portraits/women/20.jpg",