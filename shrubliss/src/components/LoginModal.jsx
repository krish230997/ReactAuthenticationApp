import React, { useState } from 'react';
import './LoginModal.css';

const LoginModal = ({ onClose }) => {
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!userEmail || !userPassword) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userEmail,
          password: userPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || 'Login failed');
      }

      const { token, user } = data;

      // Save token & user to localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      alert('Login successful!');
      onClose();
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert(err.message || 'Something went wrong');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>Login</h2>
          <button className="close-btn" onClick={onClose}>X</button>
        </div>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Your Email"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
          /> <br /> <br />
          <input
            type="password"
            placeholder="Your Password"
            value={userPassword}
            onChange={(e) => setUserPassword(e.target.value)}
          /> <br /><br />
          <button type="submit" style={{ padding: "20px", fontWeight: "bold" }}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
