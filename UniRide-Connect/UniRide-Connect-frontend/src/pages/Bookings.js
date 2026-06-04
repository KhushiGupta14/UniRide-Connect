
import React,{useEffect,useState} from 'react';
import api from '../services/api';

function Bookings(){
  const [bookings,setBookings]=useState([]);

  const load=async()=>{
    const res=await api.get('/bookings/my');
    setBookings(res.data);
  }

  const cancel=async(id)=>{
    await api.put(`/bookings/cancel/${id}`);
    load();
  }

  useEffect(()=>{load();},[]);

return (
  <div className="bookings-page">

    <h2 className="page-title">My Bookings</h2>

    {bookings.length === 0 && (
      <div className="empty-state">
        <h3>No bookings yet 🚗</h3>
        <p>Book a ride to see it here.</p>
      </div>
    )}

    <div className="rides-grid">
      {bookings.map(b => (
        <div key={b.id} className="ride-card booking-card">

          <div className="ride-header">
            <h3>{b.ride.source} → {b.ride.destination}</h3>

            <span className={
              b.status === "CANCELLED"
                ? "status-badge cancelled"
                : "status-badge confirmed"
            }>
              {b.status}
            </span>
          </div>

          <div className="ride-details">
            <p>📅 {new Date(b.ride.rideTime).toLocaleString()}</p>
            <p>💰 ₹{b.ride.farePerSeat}</p>
          </div>

          {b.status !== "CANCELLED" && (
            <button
              className="danger-btn"
              onClick={() => cancel(b.id)}
            >
              Cancel Booking
            </button>
          )}

        </div>
      ))}
    </div>

  </div>
);
}
export default Bookings;
