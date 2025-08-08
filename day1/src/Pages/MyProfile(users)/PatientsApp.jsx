import React, { useState, useEffect } from 'react';
import './PatientsApp.css';

const PatientsApp = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [toCancel, setToCancel] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setAppointments([
        {
          id: 1,
          date: '2025-08-05T14:00:00',
          doctorName: 'Dr. Soma Banerjee',
          status: 'Confirmed',
          location: 'City Hospital, Room 202',
          notes: 'Routine checkup. Arrive 10 min early.'
        },
        {
          id: 2,
          date: '2025-08-12T10:30:00',
          doctorName: 'Dr. Arjun Das',
          status: 'Pending',
          location: 'Downtown Clinic, Floor 1',
          notes: 'Discuss test results. Bring previous reports.'
        },
        {
          id: 3,
          date: '2025-09-01T09:00:00',
          doctorName: 'Dr. Priya Roy',
          status: 'Cancelled',
          location: 'Eastside Medical Center',
          notes: 'Cancelled per request.'
        },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const toggleDetails = id => setExpandedId(prev => (prev === id ? null : id));
  const handleCancel = app => setToCancel(app);
  const confirmCancel = () => {
    setAppointments(prev =>
      prev.map(a => (a.id === toCancel.id ? { ...a, status: 'Cancelled' } : a))
    );
    setToCancel(null);
  };

  if (loading) return <p>Loading your appointments…</p>;
  if (appointments.length === 0)
    return <p>You have no scheduled appointments.</p>;

  return (
    <div className="appointments-list">
      <h3>Your Booked Appointments</h3>
      <div className="appointments-grid">
        {appointments.map(app => (
          <div key={app.id} className="appointment-card">
            <div>
              <div className="appointment-date">
                {new Date(app.date).toLocaleString('en-IN', {
                  dateStyle: 'medium',
                  timeStyle: 'short'
                })}
              </div>
              <div className="appointment-info">
                Doctor: {app.doctorName}
              </div>
              <div>
                Status:{' '}
                <span className={`appointment-status status-${app.status.toLowerCase()}`}>
                  {app.status}
                </span>
              </div>
            </div>

            <button
              className="details-toggle"
              onClick={() => toggleDetails(app.id)}
            >
              {expandedId === app.id ? 'Hide Details' : 'View Details'}
            </button>

            {app.status !== 'Cancelled' && (
              <button
                className="btn-cancel"
                onClick={() => handleCancel(app)}
              >
                Cancel Booking
              </button>
            )}

            <div className={`booking-details ${expandedId === app.id ? 'open' : ''}`}>
              {expandedId === app.id && (
                <div className="booking-details-content">
                  <strong>Location:</strong> {app.location}<br/>
                  <strong>Notes:</strong> {app.notes}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {toCancel && (
        <div className="modal-backdrop">
          <div className="modal">
            <h4>Cancel Appointment?</h4>
            <p>
              Are you sure you want to cancel the appointment with {toCancel.doctorName} on{' '}
              {new Date(toCancel.date).toLocaleString('en-IN', {
                dateStyle: 'medium',
                timeStyle: 'short'
              })}?
            </p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setToCancel(null)}>
                No, keep booking
              </button>
              <button className="btn-primary" onClick={confirmCancel}>
                Yes, cancel booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientsApp;
