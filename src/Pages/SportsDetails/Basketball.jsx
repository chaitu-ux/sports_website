import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Basketball = () => {
  return (
    <div className={styles.detailsContainer}>
      <h1>Basketball</h1>
      <img src="/BasketballIMG.jpg" alt="Basketball" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Basketball is a high-energy team sport where players dribble, pass, and shoot a ball into the opposing team's hoop. It emphasizes speed, agility, coordination, and team strategy. Feel the rush of fast breaks and slam dunks!
      </p>
      <Link to="/" className={styles.backButton}>🏠 Back to Home</Link>
    </div>
  );
};

export default Basketball;
