import React, { useState } from "react";
import styles from "./CreatingSignupCard.module.css";
import { Link } from "react-router-dom";
import { FaGoogle, FaApple, FaFacebook } from "react-icons/fa";

const CreatingSignupCard = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // Save user to localStorage
    localStorage.setItem("user", JSON.stringify({
      name: formData.name,
      email: formData.email,
      password: formData.password
    }));
    alert("Signup successful! You can now log in.");
  };

  const handleSocialClick = (platform) => {
    const urls = {
      google: "https://accounts.google.com/",
      apple: "https://appleid.apple.com/",
      facebook: "https://facebook.com/"
    };
    window.open(urls[platform], "_blank");
  };

  return (
    <div className={styles.wrapper}>
      <center><h2 className={styles.heading}>Create New Account</h2></center>
      <div className={styles.signupContainer}>
        <form className={styles.signupForm} onSubmit={handleSubmit}>
          <input name="name" onChange={handleChange} value={formData.name} placeholder="Your Name" required />
          <input type="email" name="email" onChange={handleChange} value={formData.email} placeholder="Your Email" required />
          <input type="password" name="password" onChange={handleChange} value={formData.password} placeholder="Create Password" required />
          <input type="password" name="confirmPassword" onChange={handleChange} value={formData.confirmPassword} placeholder="Confirm Password" required />
          <button type="submit" className={styles.signupButton}>Signup</button>

          <div className={styles.socialLogin}>
            <p className={styles.socialText}>Or sign up with</p>
            <div className={styles.socialIcons}>
              <FaGoogle className={styles.icon} onClick={() => handleSocialClick("google")} />
              <FaApple className={styles.icon} onClick={() => handleSocialClick("apple")} />
              <FaFacebook className={styles.icon} onClick={() => handleSocialClick("facebook")} />
            </div>
          </div>
        </form>

        <p className={styles.loginText}>
          Already have an account? <Link to="/login" className={styles.loginLink}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default CreatingSignupCard;
