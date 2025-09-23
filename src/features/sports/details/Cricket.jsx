import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Cricket = () => {
  return (
    <div className={styles.detailsContainer}>
      <h1>Cricket</h1>
      <img src="/Cricket.jpg" alt="Cricket" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Cricket is a bat-and-ball game played between two teams, loved across the world. Strategy, patience, skill, and timing are key elements of this sport. Whether it’s T20 excitement or test match endurance, cricket unites millions.
      </p>
      <Link to="/" className={styles.backButton}>🏠 Back to Home</Link>
    </div>
  );
};

export default Cricket;
