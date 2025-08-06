
import React from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./SportDetail.module.css";

const SportDetail = () => {
  const { sportName } = useParams();

  const formattedName = sportName
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());

  return (
    <div className={styles.sportDetail}>
      <h1 className={styles.title}>{formattedName}</h1>
      <img src={`/${sportName}.jpg`} alt={formattedName} className={styles.image} />
      <p className={styles.description}>
        Welcome to the world of {formattedName}! Here you can experience thrilling matches, competitions, and training sessions. Stay tuned for upcoming events and championships related to {formattedName}.
      </p>
      <Link to="/" className={styles.backButton}>🏠 Back to Home</Link>
    </div>
  );
};

export default SportDetail;
