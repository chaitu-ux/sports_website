import React from "react";
import Slider from "react-slick";
import styles from "./TrophiesSlider.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const trophies = [
  { title: "Football Trophy", image: "/FIFA World Cup.jpg" },
  { title: "Basketball Cup", image: "/FIBA Basketball World Cup.webp" },
  { title: "Tennis Award", image: "/Wimbledon.jpg" },
  { title: "Cricket Shield", image: "ICC Cricket World Cup.jpg" },
  { title: "Hockey Medal", image: "/Stanley Cup.jpg" },
];

const TrophiesSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
    centerMode: true,
    centerPadding: "0px",
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className={styles.trophiesSection}>
      <div className={styles.headingWrapper}>
        <h2>🏆 Our Prestigious Trophies</h2>
      </div>
      <Slider {...settings} className={styles.sliderContainer}>
        {trophies.map((trophy, index) => (
          <div key={index} className={styles.trophyCard}>
            <img src={trophy.image} alt={trophy.title} />
            <h3>{trophy.title}</h3>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TrophiesSlider;
