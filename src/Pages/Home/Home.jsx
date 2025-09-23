import React from "react";
import ImageSlider from "../../components/sliders/ImageSlider";
import SportsTypes from "../../components/sports/SportsTypes";
import TrophiesSlider from "../../components/sliders/TrophiesSlider";
import Footer from "../../components/layout/Footer";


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
