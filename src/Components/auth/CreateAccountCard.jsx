import React, { useState } from "react";
import styles from "./CreateAccountCard.module.css";
import { Link } from "react-router-dom";

const CreateAccountCard = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && storedUser.email === email && storedUser.password === password) {
      alert(`Welcome back, ${storedUser.name}!`);
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.card}>
        <h2 className={styles.heading}>Login</h2>
        <form className={styles.form} onSubmit={handleLogin}>
          <input type="email" placeholder="Email" required className={styles.input} value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" required className={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className={styles.button}>Login</button>
        </form>

        <p className={styles.signupText}>
          Don't have an account? <Link to="/signup" className={styles.signupLink}>Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default CreateAccountCard;
