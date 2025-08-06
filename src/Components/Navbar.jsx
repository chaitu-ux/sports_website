import { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>SportsWebsite</div>

      <div className={styles.menuIcon} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search..."
          className={styles.searchInput}
        />
      </div> */}

      <ul className={`${styles.navLinks} ${menuOpen ? styles.active : ""}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>

        <li className={styles.dropdown}>
          <span className={styles.dropdownToggle}>
            Teams <FaChevronDown className={styles.dropdownIcon} />
          </span>
          <ul className={styles.dropdownMenu}>
            <li><Link to="/teams/players">Player Info</Link></li>
            <li><Link to="/teams/coaches">Coaches</Link></li>
            <li><Link to="/teams/stats">Team Stats</Link></li>
            <li><Link to="/teams/register">Register Team</Link></li>
          </ul>
        </li>

        <li><Link to="/event" onClick={() => setMenuOpen(false)}>Event</Link></li>
        <li><Link to="/aboutus" onClick={() => setMenuOpen(false)}>About Us</Link></li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        <li><Link to="/signup" onClick={() => setMenuOpen(false)}>Login</Link></li>
      </ul>
    </nav>
  );
}
