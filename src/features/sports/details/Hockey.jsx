import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Hockey = () => {
  return (
    <div className={styles.detailsContainer}>
      <h2>Hockey</h2>
      <img src="/Hockey.jpg" alt="Hockey" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Hockey is a fast-paced team sport played on ice or field where players use sticks to hit a puck or ball into the opponent’s goal.
        It demands speed, teamwork, and tactical skills. Ice hockey is especially popular in Canada, the USA, and Europe.
      </p>
      <Link to="/" className={styles.backButton}>
        🏠 Back to Home
      </Link>
    </div>
  );
}

export default Hockey;
