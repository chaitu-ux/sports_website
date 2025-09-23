import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home/Home";
import Event from "./pages/Event/Event";
import About from "./pages/About/AboutUs";
import Contact from "./pages/Contact/Contact";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Team from "./pages/Team/Team"; 
// import PlayerInfo from "./components/PlayerInfo/PlayerInfo";





// Sports Detail Pages
import Football from "./features/sports/details/Football";
import Basketball from "./features/sports/details/Basketball";
import Cricket from "./features/sports/details/Cricket";
import Badminton from "./features/sports/details/Badminton";
import Hockey from "./features/sports/details/Hockey";
import Archery from "./features/sports/details/Archery";
import Boxing from "./features/sports/details/Boxing";
import Rugby from "./features/sports/details/Rugby";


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
