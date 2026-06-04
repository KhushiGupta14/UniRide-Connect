import React from "react";
import "./Home.css";

function Dashboard() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to UniRide Connect 🚗</h1>
          <p>
            A smart campus ride-sharing platform that connects students 
            traveling in the same direction. Save money, reduce traffic, 
            and build a connected community.
          </p>
          <a href="/rides" className="hero-btn">Explore Rides</a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about">
        <div className="about-container">
          <div className="about-text">
            <h2>About UniRide Connect</h2>
            <p>
              UniRide Connect is designed to make student travel affordable, 
              convenient, and eco-friendly. Students can offer rides, book rides, 
              and manage their travel plans easily through a simple dashboard.
            </p>
            <p>
              Our mission is to reduce transportation costs and carbon footprint 
              while strengthening campus collaboration.
            </p>
          </div>

          <img 
            src="https://images.unsplash.com/photo-1525104698733-efc5b5b9e8f6"
            alt="Students carpooling"
          />
        </div>
      </section>

      {/* CONTACT SECTION */}
<section id="contact" className="contact">
  <div className="contact-container">

    <div className="contact-info">
      <h2>Get in Touch</h2>
      <p>
        Have questions or suggestions? We'd love to hear from you.
        UniRide Connect is built for students, by students.
      </p>

      <div className="contact-details">
        <p><strong>Email:</strong> support@unirideconnect.com</p>
        <p><strong>Phone:</strong> +91 9876543210</p>
        <p><strong>Location:</strong> Campus Transport Office</p>
      </div>
    </div>

    <div className="contact-form">
      <input placeholder="Your Name" />
      <input placeholder="Your Email" />
      <textarea placeholder="Your Message" rows="4"></textarea>
      <button>Send Message</button>
    </div>

  </div>
</section>

{/* FOOTER */}
<footer className="footer">
  <div className="footer-content">
    <h3>UniRide Connect</h3>
    <p>Smart Campus Ride Sharing Platform</p>

    <div className="footer-links">
      <a href="/">Home</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </div>

    <p className="copyright">
      © {new Date().getFullYear()} UniRide Connect. All rights reserved.
    </p>
  </div>
</footer>

    </div>
  );
}

export default Dashboard;