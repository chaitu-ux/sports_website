
import React from "react";
import styles from "./AboutContent.module.css"


import { FaMapMarkerAlt, FaInfoCircle, FaPhoneAlt } from "react-icons/fa";

const AboutUs = () => {
  return (
    <div className={styles.aboutUsContainer}>
      <h1 className={styles.heading}>About Us</h1>
      <p className={styles.content}>
        Welcome to our Sports Website! We are passionate about bringing you the latest updates, events, and highlights from the world of sports. Stay connected with us for more exciting events and news.
      </p>

      <div className={styles.cardsContainer}>
        <div className={styles.card}>
          <FaInfoCircle size={40} color="black" style={{ marginBottom: "15px" }} />
          <h3>Information</h3>
          <p>All about our journey, mission, and achievements in sports world.</p>
        </div>

        <div className={styles.card}>
          <FaMapMarkerAlt size={40} color="black" style={{ marginBottom: "15px" }} />
          <h3>Branches</h3>
          <p>Find our branches across the country to join and support your passion for sports!</p>
        </div>

        <div className={styles.card}>
          <FaPhoneAlt size={40} color="black" style={{ marginBottom: "15px" }} />
          <h3>Contact</h3>
          <p>Reach out to us for any queries, support, or collaboration opportunities.</p>
        </div>
      </div>
      
    </div>
  );
};

export default AboutUs;
