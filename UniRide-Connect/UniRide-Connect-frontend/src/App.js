import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Rides from './pages/Rides';
import MyRides from './pages/MyRides';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    window.location.reload();
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo">UniRide Connect</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/rides">Rides</Link>

          {!isLoggedIn ? (
            <>
              <Link to="/login" className="btn-outline">Login</Link>
              <Link to="/register" className="btn-primary">Register</Link>
            </>
          ) : (
            <>
              <Link to="/my-rides">My Rides</Link>
              <Link to="/bookings">Bookings</Link>
              <Link to="/profile">Profile</Link>
              <button onClick={handleLogout} className="btn-danger">
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/rides" element={<Rides />} />
        <Route path="/my-rides" element={<MyRides />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}
export default App;