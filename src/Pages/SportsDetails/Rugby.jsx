import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Rugby = () => {
  return (
    <div className={styles.detailsContainer}>
      <h1>Rugby</h1>
      <img src="/Rugby.jpg" alt="Rugby" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Rugby is a physically demanding team sport where players carry, pass, and kick an oval ball to score points. It emphasizes strength, stamina, and strategy.
      </p>
      <Link to="/" className={styles.backButton}>🏠 Back to Home</Link>
    </div>
  );
};

export default Rugby;
