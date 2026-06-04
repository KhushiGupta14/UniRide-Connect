import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Auth.css';

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: ""
  });

  const handleRegister = async () => {

    if (!form.name || !form.email || !form.password || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone
      });

      alert("Registered Successfully ✅ Please login.");
      navigate('/login');

    } catch (error) {
      alert("Registration Failed ❌");
      console.error(error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Your Account</h2>

        <input
          placeholder="Full Name"
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email Address"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          maxLength="10"
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button onClick={handleRegister}>Register</button>

<div className="auth-footer">
  <p>Already have an account?</p>
  <button
    className="auth-login-btn"
    onClick={() => navigate('/login')}
  >
    Login
  </button>
</div>

      </div>
    </div>
  );
}

export default Register;