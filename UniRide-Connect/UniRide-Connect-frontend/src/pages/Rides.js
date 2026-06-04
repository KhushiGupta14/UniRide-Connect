import React, { useEffect, useState } from 'react';
import api from '../services/api';

function Rides() {

  const [rides, setRides] = useState([]);

  const [form, setForm] = useState({
    source: "",
    destination: "",
    rideTime: "",
    availableSeats: "",
    farePerSeat: ""
  });

  const loadAll = async () => {
    try {
      const res = await api.get('/rides/all');
      setRides(res.data);
    } catch (err) {
      console.error("Error loading rides", err);
    }
  };

  const createRide = async () => {

    if (!form.source || !form.destination ||
        !form.rideTime || !form.availableSeats || !form.farePerSeat) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.post('/rides', {
        source: form.source,
        destination: form.destination,
        rideTime: form.rideTime,
        availableSeats: parseInt(form.availableSeats),
        farePerSeat: parseFloat(form.farePerSeat)
      });

      alert("Ride created successfully!");

      setForm({
        source: "",
        destination: "",
        rideTime: "",
        availableSeats: "",
        farePerSeat: ""
      });

      loadAll();
    } catch (err) {
      console.error("Error creating ride", err);
      alert("Failed to create ride");
    }
  };

  // ✅ SEARCH FUNCTION ADDED
  const searchRide = async () => {
    if (!form.source || !form.destination) {
      alert("Enter source and destination to search");
      return;
    }

    try {
      const res = await api.get(
        `/rides/search?source=${form.source}&destination=${form.destination}`
      );
      setRides(res.data);
    } catch (err) {
      console.error("Error searching rides", err);
    }
  };

  const bookRide = async (rideId) => {
    try {
      await api.post(`/bookings/${rideId}`);
      alert("Ride booked successfully!");
      loadAll();
    } catch (err) {
      console.error("Error booking ride", err);
      alert("Booking failed");
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  return (
  <div className="rides-page">

    <h2 className="page-title">Available Rides</h2>

    {/* FORM CARD */}
    <div className="ride-form-card">

      <div className="form-grid">
        <input
          placeholder="Source"
          value={form.source}
          onChange={e => setForm({...form, source: e.target.value})}
        />

        <input
          placeholder="Destination"
          value={form.destination}
          onChange={e => setForm({...form, destination: e.target.value})}
        />

        <input
          type="datetime-local"
          value={form.rideTime}
          onChange={e => setForm({...form, rideTime: e.target.value})}
        />

        <input
          type="number"
          placeholder="Seats"
          value={form.availableSeats}
          onChange={e => setForm({...form, availableSeats: e.target.value})}
        />

        <input
          type="number"
          placeholder="Fare (₹)"
          value={form.farePerSeat}
          onChange={e => setForm({...form, farePerSeat: e.target.value})}
        />
      </div>

      <div className="form-buttons">
        <button className="primary-btn" onClick={createRide}>
          Create Ride
        </button>

        <button className="secondary-btn" onClick={searchRide}>
          Search
        </button>

        <button className="secondary-btn" onClick={loadAll}>
          Show All
        </button>
      </div>

    </div>

    {/* RIDE LIST */}
    <div className="rides-grid">
      {rides.map(r => (
        <div key={r.id} className="ride-card">

          <h3>{r.source} → {r.destination}</h3>

          <div className="ride-details">
            <p>🪑 Seats: {r.availableSeats}</p>
            <p>💰 ₹{r.farePerSeat}</p>
            <p>⏰ {new Date(r.rideTime).toLocaleString()}</p>
          </div>

          {r.availableSeats > 0 ? (
            <button
              className="primary-btn"
              onClick={() => bookRide(r.id)}
            >
              Book Ride
            </button>
          ) : (
            <button className="disabled-btn" disabled>
              Full
            </button>
          )}

        </div>
      ))}
    </div>

  </div>
);
}

export default Rides;