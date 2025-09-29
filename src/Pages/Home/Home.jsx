import React from "react";
import ImageSlider from "../../Components/sliders/ImageSlider";
import SportsTypes from "../../Components/sports/SportsTypes";
import TrophiesSlider from "../../Components/sliders/TrophiesSlider";
import Footer from "../../Components/layout/Footer";


const Home = () => {
  return (
    <div>
       
      <ImageSlider />
      <SportsTypes /> 
      <TrophiesSlider />
      <Footer />

    </div>
  );
};

export default Home;
