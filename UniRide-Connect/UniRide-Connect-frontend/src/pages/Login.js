import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Auth.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post(
        `/auth/login?email=${email}&password=${password}`
      );

      // Save token
      localStorage.setItem('token', res.data);

      alert('Login Successful');

      // Redirect to home
      navigate('/');

      // Force navbar refresh
      window.location.reload();

    } catch (error) {
      alert('Invalid Credentials');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login to UniRide</h2>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;