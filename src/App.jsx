import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Event from "./Pages/Event";
import About from "./Pages/AboutUs";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Team from "./Pages/Team"; 
// import PlayerInfo from "./components/PlayerInfo/PlayerInfo";





// Sports Detail Pages
import Football from "./Pages/SportsDetails/Football";
import Basketball from "./Pages/SportsDetails/Basketball";
import Cricket from "./Pages/SportsDetails/Cricket";
import Badminton from "./Pages/SportsDetails/Badminton";
import Hockey from "./Pages/SportsDetails/Hockey";
import Archery from "./Pages/SportsDetails/Archery";
import Boxing from "./Pages/SportsDetails/Boxing";
import Rugby from "./Pages/SportsDetails/Rugby";


const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event" element={<Event />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/teams/*" element={<Team />} />
        {/* <Route path="/SportsDetails"element={<playerData/>}/>     */}

        {/* Sports Details Routes */}
        
        <Route path="/sports/football" element={<Football />} />
        <Route path="/sports/basketball" element={<Basketball />} />
        <Route path="/sports/cricket" element={<Cricket />} />
        <Route path="/sports/badminton" element={<Badminton />} />
        <Route path="/sports/hockey" element={<Hockey />} />
        <Route path="/sports/archery" element={<Archery />} />
        <Route path="/sports/boxing" element={<Boxing />} />
        <Route path="/sports/rugby" element={<Rugby />} />

      </Routes>
    </>
  );
};

export default App;
