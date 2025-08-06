
import React from "react";
import styles from "./SportsTypes.module.css";
import { Link } from "react-router-dom";

const sports = [
  { name: "Football", image: "Football.jpg" },
  { name: "Basketball", image: "BasketballIMG.jpg" },
  { name: "Cricket", image: "Cricket.jpg" },
  { name: "Badminton", image: "BatmentenIMG.jpg" },
  { name: "Hockey", image: "Hockey.jpg" },
  { name: "Archery", image: "Archery.jpg" },
  { name: "Boxing", image: "Boxing.jpg" },
  { name: "Rugby", image: "RugbyIMG.jpg" },
];

const SportsTypes = () => {
  return (
    <section className={styles.sportsSection}>
      <h2>Types of Sports We Organize</h2>
      <div className={styles.cardContainer}>
        {sports.map((sport, index) => (
          <div key={index} className={styles.card}>
            <img
              src={`/${sport.image}`}
              alt={sport.name}
              className={styles.cardImage}
            />
            <h3 className={styles.sportName}>{sport.name}</h3>
            <p className={styles.sportDescription}>
              Experience the excitement of {sport.name} with us!
            </p>
            <Link
              to={`/sports/${sport.name.toLowerCase().replace(/\s+/g, "")}`}
              className={styles.exploreButton}
            >
              Explore
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SportsTypes;
