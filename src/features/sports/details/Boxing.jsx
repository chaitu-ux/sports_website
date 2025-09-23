import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Boxing = () => {
  return (
    <div className={styles.detailsContainer}>
      <h2>Boxing</h2>
      <img src="/Boxing.jpg" alt="Boxing" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Boxing is a combat sport where two competitors fight using their fists, wearing padded gloves, inside a ring. 
        The goal is to score points by landing punches on the opponent or to achieve a knockout. 
        Boxing demands strength, endurance, and tactical thinking.
      </p>
      <Link to="/" className={styles.backButton}>
        🏠 Back to Home
      </Link>
    </div>
  );
};

export default Boxing;
