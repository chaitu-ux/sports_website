import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Badminton = () => {
  return (
    <div className={styles.detailsContainer}>
      <h1>Badminton</h1>
      <img src="/BatmentenIMG.jpg" alt="Badminton" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Badminton is a fast-paced racquet sport where players hit a shuttlecock across a net. It demands quick reflexes, stamina, and tactical thinking. Experience the thrilling rallies and smash your way to victory!
      </p>
      <Link to="/" className={styles.backButton}>🏠 Back to Home</Link>
    </div>
  );
};

export default Badminton;
