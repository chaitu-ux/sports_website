import React, { useState } from "react";
import styles from "./RegisterTeam.module.css";

const RegisterTeam = () => {
  const [formData, setFormData] = useState({
    teamName: "",
    sport: "",
    coach: "",
    players: "",
    contact: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Team Registered Successfully!");
    console.log(formData);
    setFormData({
      teamName: "",
      sport: "",
      coach: "",
      players: "",
      contact: "",
    });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Register Your Team</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="teamName"
          placeholder="Team Name"
          value={formData.teamName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="sport"
          placeholder="Sport"
          value={formData.sport}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="coach"
          placeholder="Coach Name"
          value={formData.coach}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="players"
          placeholder="Number of Players"
          value={formData.players}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="contact"
          placeholder="Contact Number"
          value={formData.contact}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterTeam;
