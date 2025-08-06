import React from "react";
import Slider from "react-slick";
import styles from "./ImageSlider.module.css";

const ImageSlider = () => {
  const images = [
    "BasseballaIMG.jpg",
    "BatmentenIMG.jpg",
    "RugbyIMG.jpg",
    "SnowBoarding.jpg"
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: true,
    pauseOnHover: false,
    cssEase: "ease-in-out"
  };
  

  return (
    <div className={styles.sliderContainer}>
<Slider 
  {...settings} 
  appendDots={dots => (
    <div className={styles.sliderDots}>
      <ul> {dots} </ul>
    </div>
  )}
  customPaging={i => (
    <div className={styles.dot}></div>
  )}
>
        {images.map((src, index) => (
          <div key={index} className={styles.slide}>
            <img src={src} alt={`slide-${index}`} className={styles.slideImage} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageSlider;
