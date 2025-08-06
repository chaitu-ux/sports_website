import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Archery = () => {
  return (
    <div className={styles.detailsContainer}>
      <h2>Archery</h2>
      <img src="/Archery.jpg" alt="Archery" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Archery is the art and sport of shooting arrows with a bow. 
        It dates back thousands of years, originally used for hunting and warfare. 
        Today, archery is a competitive sport featured in the Olympics, requiring focus, precision, and steady hands.
      </p>
      <Link to="/" className={styles.backButton}>
        🏠 Back to Home
      </Link>
    </div>
  );
};

export default Archery;
