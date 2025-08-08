import React from "react";
import "./Appointments.css";

const Appointments = () => {
  const appointments = [
    {
      id: 1,
      name: "Anita Das",
      age: 32,
      date: "2025-08-05",
      doctor: "Dr. Mehta",
      fees: "₹500",
    },
    {
      id: 2,
      name: "Rohit Sen",
      age: 45,
      date: "2025-08-06",
      doctor: "Dr. Shukla",
      fees: "₹600",
    },
  ];

  return (
    <div className="appointments-container">
      <h2 className="appointments-heading">Patient Appointments</h2>
      <div className="appointments-table-wrapper">
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Date</th>
              <th>Doctor</th>
              <th>Fees</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.date}</td>
                <td>{item.doctor}</td>
                <td>{item.fees}</td>
                <td>
                  <button className="done-btn">Done</button>
                  <button className="cancel-btn">Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Appointments;
