import React from 'react';
import './Category.css';
import cardio from "../Category/cardio.jpg";
import ortho from "../Category/ortho.jpg";
import Neurologist from "../Category/Neurologist.jpg";
import Psychiatrist from "../Category/Psychiatrist.jpg";
import Pediatrician from "../Category/Pediatrician.jpg";
import obGYN from "../Category/ObGYN.jpg";
import Anesthesiologist from "../Category/Anesthesiologist.jpg";
import Radiologist from "../Category/Radiologist.jpg";
import EmergencyPhysician from "../Category/Emergency Physician.jpg";
import { NavLink } from "react-router-dom";

// ✅ Move data outside the component (prevents re-init on every render)
const doctorCategories = [
  { name: "Cardiologist", description: "Treats heart and blood vessel conditions.", img: cardio },
  { name: "Orthopedic Surgeon", description: "Focuses on bones, joints & ligaments.", img: ortho },
  { name: "Neurologist", description: "Treats brain, spine & nerve disorders.", img: Neurologist },
  { name: "Psychiatrist", description: "Mental health & behavioral disorders.", img: Psychiatrist },
  { name: "Pediatrician", description: "Medical care for infants to teens.", img: Pediatrician },
  { name: "OBGYN", description: "Women's reproductive health specialist.", img: obGYN },
  { name: "Anesthesiologist", description: "Manages anesthesia & pain during surgery.", img: Anesthesiologist },
  { name: "Radiologist", description: "Interprets medical images (X-ray, MRI).", img: Radiologist },
  { name: "Emergency Physician", description: "Handles acute illnesses in ER settings.", img: EmergencyPhysician }
];

export default function DoctorCardList() {
  return (
    <div className='heading'>
      <h1>Category</h1>
      <div className="card-container">
        {doctorCategories.map((doc) => (
          <div key={doc.name} className="card">
            {doc.img ? (
              <img src={doc.img} alt={doc.name} className="card-img" loading="lazy" />
            ) : (
              <div className="card-placeholder">No Image</div>
            )}
            <h3 className="card-title">{doc.name}</h3>
            <p className="card-desc">{doc.description}</p>
            <div className='btn'>
              <NavLink
                to={`/category/${doc.name.replace(/\s+/g, "-").toLowerCase()}`}
                className="see-more-btn"
              >
                See more
              </NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
