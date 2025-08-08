// src/components/CategoryDoctors.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import './CategoryDoctors.css';

const doctors = [
  {
    name: "Dr. Arjun Mehta",
    category: "Cardiologist",
    description: "Expert in interventional cardiology and angioplasty.",
    qualification: "MBBS, MD, DM (Cardiology)",
    experience: "12 years",
    image: "https://randomuser.me/api/portraits/men/11.jpg"
  },
  {
    name: "Dr. Rina Sharma",
    category: "Cardiologist",
    description: "Specialist in heart failure and pacemaker therapy.",
    qualification: "MBBS, DNB (Cardiology)",
    experience: "9 years",
    image: "https://randomuser.me/api/portraits/women/11.jpg"
  },
  {
    name: "Dr. Aisha Khan",
    category: "Orthopedic Surgeon",
    description: "Specialist in joint replacement and sports injuries.",
    qualification: "MBBS, MS (Orthopedics)",
    experience: "10 years",
    image: "https://randomuser.me/api/portraits/women/12.jpg"
  },
  {
    name: "Dr. Rohit Patel",
    category: "Orthopedic Surgeon",
    description: "Expert in spinal surgeries and trauma care.",
    qualification: "MBBS, DNB (Orthopedics)",
    experience: "8 years",
    image: "https://randomuser.me/api/portraits/men/12.jpg"
  },
  {
    name: "Dr. Meera Iyer",
    category: "Neurologist",
    description: "Specialist in movement disorders and headaches.",
    qualification: "MD, DM (Neurology)",
    experience: "11 years",
    image: "https://randomuser.me/api/portraits/women/13.jpg"
  },
  {
    name: "Dr. Rakesh Bansal",
    category: "Neurologist",
    description: "Experienced in treating epilepsy and stroke.",
    qualification: "MD, DM (Neurology)",
    experience: "15 years",
    image: "https://randomuser.me/api/portraits/men/13.jpg"
  },
  {
    name: "Dr. Vikram Rao",
    category: "Psychiatrist",
    description: "Focused on adult mental health and therapy.",
    qualification: "MBBS, MD (Psychiatry)",
    experience: "13 years",
    image: "https://randomuser.me/api/portraits/men/14.jpg"
  },
  {
    name: "Dr. Sana Verma",
    category: "Psychiatrist",
    description: "Specialist in child and adolescent psychiatry.",
    qualification: "MBBS, DPM",
    experience: "7 years",
    image: "https://randomuser.me/api/portraits/women/14.jpg"
  },
  {
    name: "Dr. Kavita Desai",
    category: "Pediatrician",
    description: "Newborn care and childhood vaccinations expert.",
    qualification: "MBBS, MD (Pediatrics)",
    experience: "14 years",
    image: "https://randomuser.me/api/portraits/women/15.jpg"
  },
  {
    name: "Dr. Mohan Gupta",
    category: "Pediatrician",
    description: "Specialist in growth, development and nutrition.",
    qualification: "MBBS, DCH",
    experience: "9 years",
    image: "https://randomuser.me/api/portraits/men/15.jpg"
  },
  {
    name: "Dr. Pooja Nair",
    category: "OBGYN",
    description: "Expert in high-risk pregnancy and infertility.",
    qualification: "MBBS, MS (Obstetrics & Gynecology)",
    experience: "15 years",
    image: "https://randomuser.me/api/portraits/women/16.jpg"
  },
  {
    name: "Dr. Latika Bose",
    category: "OBGYN",
    description: "Focuses on laparoscopic gyne surgeries and PCOS.",
    qualification: "MBBS, DGO",
    experience: "10 years",
    image: "https://randomuser.me/api/portraits/women/17.jpg"
  },
  {
    name: "Dr. Sameer Salvi",
    category: "Anesthesiologist",
    description: "Pain management and critical surgery support.",
    qualification: "MBBS, MD (Anesthesiology)",
    experience: "11 years",
    image: "https://randomuser.me/api/portraits/men/16.jpg"
  },
  {
    name: "Dr. Grace Peter",
    category: "Anesthesiologist",
    description: "Cardiac anesthesia and intensive care specialist.",
    qualification: "MBBS, DA",
    experience: "8 years",
    image: "https://randomuser.me/api/portraits/women/18.jpg"
  },
  {
    name: "Dr. Anil Kamat",
    category: "Radiologist",
    description: "MRI and CT imaging interpretation expert.",
    qualification: "MBBS, MD (Radiology)",
    experience: "13 years",
    image: "https://randomuser.me/api/portraits/men/17.jpg"
  },
  {
    name: "Dr. Neha Saxena",
    category: "Radiologist",
    description: "Focuses on ultrasound and interventional imaging.",
    qualification: "MBBS, DMRD",
    experience: "10 years",
    image: "https://randomuser.me/api/portraits/women/19.jpg"
  },
  {
    name: "Dr. Tarun Singh",
    category: "Emergency Physician",
    description: "Handles trauma, poisoning, and emergency resuscitation.",
    qualification: "MBBS, MEM",
    experience: "9 years",
    image: "https://randomuser.me/api/portraits/men/18.jpg"
  },
  {
    name: "Dr. Alka Sood",
    category: "Emergency Physician",
    description: "Experienced in critical care and rapid response.",
    qualification: "MBBS, MD (Emergency Medicine)",
    experience: "7 years",
    image: "https://randomuser.me/api/portraits/women/20.jpg"
  }
];

export default function CategoryDoctors() {
  const { category } = useParams();
  const navigate = useNavigate();

  const decodedCategory = category.replace(/-/g, ' ').toLowerCase();
  const filteredDoctors = doctors.filter(
    (doc) => doc.category.toLowerCase() === decodedCategory
  );

  return (
    <div>
      <h2 className="category-heading">
        Doctors - {decodedCategory.charAt(0).toUpperCase() + decodedCategory.slice(1)}
      </h2>

      <div className="doctor-list">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc, index) => (
            <div className="doctor-card" key={index}>
              <img src={doc.image} alt={doc.name} className="doctor-image" />
              <div className="card-details">
                <h3>{doc.name}</h3>
                <p><strong>Category:</strong> {doc.category}</p>
                <p><strong>Description:</strong> {doc.description}</p>
                <p><strong>Qualification:</strong> {doc.qualification}</p>
                <p><strong>Experience:</strong> {doc.experience}</p>
                <NavLink
                  to={`/bookappointment/${encodeURIComponent(doc.name)}`}
                  state={{
                    name: doc.name,
                    specialty: doc.category,
                    qualifications: doc.qualification,
                    img: doc.image
                  }}
                >
                  <button className="book-btn">Book Appointment</button>
                </NavLink>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center' }}>No doctors available for this category.</p>
        )}
      </div>
    </div>
  );
}
