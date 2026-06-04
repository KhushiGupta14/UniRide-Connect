import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ isLoggedIn, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="logo">UniRide</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/rides">Rides</Link></li>

        {!isLoggedIn ? (
          <>
            <li><Link to="/login" className="btn-outline">Login</Link></li>
            <li><Link to="/register" className="btn-primary">Register</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/rides/my">My Rides</Link></li>
            <li><Link to="/bookings">Bookings</Link></li>
            <li><Link to="/profile">Profile</Link></li>
            <li>
  <button onClick={onLogout} >
    Logout
  </button>
</li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;