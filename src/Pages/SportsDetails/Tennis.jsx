import React from "react";
import { Link } from "react-router-dom";
import styles from "./SportsDetails.module.css";

const Tennis = () => {
  return (
    <div className={styles.detailsContainer}>
      <h1>Tennis</h1>
      <img src="/Tennis.jpg" alt="Tennis" className={styles.detailsImage} />
      <p className={styles.detailsText}>
        Tennis is a popular racket sport played individually or in doubles. Players hit a ball over a net, aiming to win points by making it difficult for their opponent to return the shot.
      </p>
      <Link to="/" className={styles.backButton}>🏠 Back to Home</Link>
    </div>
  );
};

export default Tennis;
