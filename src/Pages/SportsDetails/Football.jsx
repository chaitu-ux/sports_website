import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Football = () => {
  return (
    <div className={styles.detailsContainer}>
      <h1>Football</h1>
      <img src="/Football.jpg" alt="Football" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Football is a globally loved team sport where two teams of 11 players each aim to score goals by moving a ball beyond the goal line into the opposing goal. It teaches teamwork, strategy, and endurance while creating thrilling moments and unforgettable memories.
      </p>
      <Link to="/" className={styles.backButton}>🏠 Back to Home</Link>
    </div>
  );
};

export default Football;
