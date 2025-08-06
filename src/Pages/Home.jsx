import React from "react";
import ImageSlider from "../Components/ImageSlider";
import SportsTypes from "../Components/SportsTypes";
import TrophiesSlider from "../Components/TrophiesSlider";
import Footer from "../Components/Footer";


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
