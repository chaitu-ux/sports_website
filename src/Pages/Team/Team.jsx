import React from "react";
import { Routes, Route } from "react-router-dom";
import PlayerInfo from "../../features/teams/PlayerInfo";
import Coaches from "../../features/teams/Coaches";
import TeamStats from "../../features/teams/TeamStats";
import RegisterTeam from "../../features/teams/RegisterTeam";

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
