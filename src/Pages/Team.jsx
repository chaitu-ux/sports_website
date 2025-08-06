import React from "react";
import { Routes, Route } from "react-router-dom";
import PlayerInfo from "./Teams/PlayerInfo";
import Coaches from "./Teams/Coaches";
import TeamStats from "./Teams/TeamStats";
import RegisterTeam from "./Teams/RegisterTeam";

const Team = () => {
  return (
    <Routes>
      <Route path="/players" element={<PlayerInfo />} />
      <Route path="/coaches" element={<Coaches />} />
      <Route path="/stats" element={<TeamStats />} />
      <Route path="/register" element={<RegisterTeam />} />
    </Routes>
  );
};

export default Team;
