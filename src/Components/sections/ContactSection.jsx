import React from "react";
import styles from "./ContactSection.module.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const ContactSection = () => {
  return (
    <div className={styles.contactSection}>
      <center><h1 className={styles.heading}>Contact Us</h1></center>

      <div className={styles.contactContent}>
        
        <div className={styles.contactDetails}>
          <h2>Get in Touch</h2>
          <div className={styles.detailItem}>
            <FaMapMarkerAlt className={styles.icon} />
            <p>123 Main Street, YourCity, YourCountry</p>
          </div>
          <div className={styles.detailItem}>
            <FaPhoneAlt className={styles.icon} />
            <p>+91 1234567890</p>
          </div>
          <div className={styles.detailItem}>
            <FaEnvelope className={styles.icon} />
            <p>contact@sportswebsite.com</p>
          </div>
        </div>

        <form className={styles.contactForm}>
          <h2>Send a Message</h2>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <div className={styles.buttonContainer}>
            <button type="submit" className={styles.sendButton}>Send Message</button>
          </div>
        </form>

      </div> 
    </div>
  );
};

export default ContactSection;
