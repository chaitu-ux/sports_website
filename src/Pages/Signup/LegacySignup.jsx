// Sports/Signup.jsx
import React from "react";

const Signup = () => {
  return (
    <div style={{
      maxWidth: '400px',
      margin: '2rem auto',
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Sign Up</h2>
      <input type="text" placeholder="Full Name" style={{
        width: '100%',
        padding: '0.5rem',
        marginBottom: '1rem',
        borderRadius: '0.375rem',
        border: '1px solid #ccc'
      }} />
      <input type="email" placeholder="Email" style={{
        width: '100%',
        padding: '0.5rem',
        marginBottom: '1rem',
        borderRadius: '0.375rem',
        border: '1px solid #ccc'
      }} />
      <input type="password" placeholder="Password" style={{
        width: '100%',
        padding: '0.5rem',
        marginBottom: '1rem',
        borderRadius: '0.375rem',
        border: '1px solid #ccc'
      }} />
      <button style={{
        width: '100%',
        padding: '0.5rem',
        backgroundColor: '#2563eb',
        color: 'white',
        border: 'none',
        borderRadius: '0.375rem'
      }}>
        Sign Up
      </button>
    </div>
  );
};

export default Signup;
