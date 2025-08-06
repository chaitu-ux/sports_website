import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Swimming = () => {
  return (
    <div className={styles.detailsContainer}>
      <h1>Swimming</h1>
      <img src="/Swimming.jpg" alt="Swimming" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Swimming is a life-saving and competitive water sport that involves various styles like freestyle, breaststroke, and butterfly. It boosts endurance, muscle strength, and cardiovascular fitness.
      </p>
      <Link to="/" className={styles.backButton}>🏠 Back to Home</Link>
    </div>
  );
};

export default Swimming;
