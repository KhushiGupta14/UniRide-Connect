import React, { useEffect, useState } from 'react';
import api from '../services/api';

function MyRides() {

  const [rides, setRides] = useState([]);

  const loadMyRides = async () => {
    try {
      const res = await api.get('/rides/my');
      setRides(res.data);
    } catch (err) {
      console.error("Error loading my rides", err);
      alert("Failed to load your rides");
    }
  };

  useEffect(() => {
    loadMyRides();
  }, []);

return (
  <div className="myrides-page">

    <h2 className="page-title">My Created Rides</h2>

    {rides.length === 0 && (
      <div className="empty-state">
        <h3>No rides created yet 🚗</h3>
        <p>Start by creating your first ride.</p>
      </div>
    )}

    <div className="rides-grid">
      {rides.map(r => (
        <div key={r.id} className="ride-card my-ride-card">

          <div className="ride-header">
            <h3>{r.source} → {r.destination}</h3>
            <span className="badge">Your Ride</span>
          </div>

          <div className="ride-details">
            <p>🪑 Seats: {r.availableSeats}</p>
            <p>💰 ₹{r.farePerSeat}</p>
            <p>⏰ {new Date(r.rideTime).toLocaleString()}</p>
          </div>

        </div>
      ))}
    </div>

  </div>
);
}

export default MyRides;