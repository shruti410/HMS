import React, { useState, useEffect } from "react";
import "./course.css";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";

const courses = [
  {
    id: 1,
    title: "Patient Record Management",
    description: "Securely store, access, and manage complete patient histories with just a few clicks.",
    image: img1,
  },
  {
    id: 2,
    title: "Doctor Scheduling Made Easy",
    description: "Automate and organize doctor shifts, appointments, and availability in real-time.",
    image: img2,
  },
  {
    id: 3,
    title: "Smart Billing & Invoicing",
    description: "Generate accurate bills and receipts with automated payment tracking and reports.",
    image: img3,
  },
];


const CourseSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === courses.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider-container">
      <div
        className="slider-image"
        style={{ backgroundImage: `url(${courses[currentIndex].image})` }}
      >
        <div className="slider-text">
          <h1>{courses[currentIndex].title}</h1>
          <p>{courses[currentIndex].description}</p>
        </div>

        <div className="slider-dots">
          {courses.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseSlider;
