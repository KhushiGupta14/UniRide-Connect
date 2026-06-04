import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>Ride Smarter with UniRide</h1>
        <p>Find affordable rides, connect with students, travel together.</p>
        <div className="hero-buttons">
          <a href="/rides" className="btn-primary">Explore Rides</a>
          <a href="/register" className="btn-outline">Get Started</a>
        </div>
      </div>
    </div>
  );
};

export default Home;