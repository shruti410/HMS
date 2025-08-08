import React from 'react';
import './Services.css';

const Services = () => {
  const hospitalServices = [
    {
      title: "Emergency Care",
      description: "24/7 emergency services with fully equipped ambulance support."
    },
    {
      title: "Insurance",
      description: "24/7 emergency services with fully equipped ambulance support."
    },
    {
      title: "Easy appoinment",
      description: "24/7 emergency services with fully equipped ambulance support."
    },
    {
      title: "Radiology",
      description: "Advanced X-ray, MRI, and CT scan services available."
    },
    {
      title: "Laboratory Tests",
      description: "Fast and accurate blood, urine, and pathology tests."
    },
    {
      title: "Pharmacy",
      description: "In-house pharmacy with 24/7 availability of medicines."
    },
    {
      title: "Vaccination Center",
      description: "Routine and travel vaccinations for all age groups."
    },
    {
      title: "In-Patient Room",
      description: "Comfortable in-patient rooms with round-the-clock care."
    },
  ];

  return (
    <section className="services-section">
      <h2>Our Services</h2>
      <div className="services-container">
        {hospitalServices.map((service, index) => (
          <div className="service-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;