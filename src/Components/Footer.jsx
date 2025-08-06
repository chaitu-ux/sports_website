import React from 'react';
import style from './footer.module.css';
import { SocialIcon } from 'react-social-icons';

const Footer = () => {
  return (
    <footer className={style.footerSection}>
      <div className={style.container}>
        <div className={style.row}>
          
          <div className={style.widget}>
            <h3>News</h3>
            <ul className={style.links}>
              <li><a href="#">All</a></li>
              <li><a href="#">Club News</a></li>
              <li><a href="#">Media Center</a></li>
              <li><a href="#">Video</a></li>
              <li><a href="#">RSS</a></li>
            </ul>
          </div>

          
          <div className={style.widget}>
            <h3>Tickets</h3>
            <ul className={style.links}>
              <li><a href="#">Online Ticket</a></li>
              <li><a href="#">Payment and Prices</a></li>
              <li><a href="#">Contact & Booking</a></li>
              <li><a href="#">Tickets</a></li>
              <li><a href="#">Coupon</a></li>
            </ul>
          </div>

          
          <div className={style.widget}>
            <h3>Matches</h3>
            <ul className={style.links}>
              <li><a href="#">Standings</a></li>
              <li><a href="#">World Cup</a></li>
              <li><a href="#">La Liga</a></li>
              <li><a href="#">Hyper Cup</a></li>
              <li><a href="#">World League</a></li>
            </ul>
          </div>

          
          <div className={style.widget}>
            <h3>Social</h3>
            <div className={style.socialIcons}>
              <SocialIcon url="https://twitter.com" bgColor="white" fgColor="black" />
              <SocialIcon url="https://facebook.com" bgColor="white" fgColor="black" />
              <SocialIcon url="https://instagram.com" bgColor="white" fgColor="black" />
              <SocialIcon url="https://youtube.com" bgColor="white" fgColor="black" />
            </div>
          </div>
        </div>
      </div>

      <div className={style.textCenter}>
        {/* <p>
          &copy; {new Date().getFullYear()} All rights reserved | Made with{" "}
          <span className={style.heart}>&#10084;</span> by{" "}
          <a href="#" target="_blank" rel="noopener noreferrer">Chaitanya</a>
        </p> */}
      </div>
    </footer>
  );
};

export default Footer;
