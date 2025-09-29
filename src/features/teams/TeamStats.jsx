import React from "react";
import styles from "./TeamStacts.module.css";
import Footer from "../../Components/layout/Footer";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const teamStatsData = [
  {
    sport: "Football",
    teamName: "Thunder FC",
    championships: 6,
    ranking: 2,
    image: "https://i.pinimg.com/736x/e2/b6/03/e2b603830d7f45c908ce780eef9e15eb.jpg",
    performance: [
      { name: "Wins", value: 60 },
      { name: "Losses", value: 25 },
      { name: "Draws", value: 15 },
    ],
  },
  {
    sport: "Basketball",
    teamName: "Hoop Kings",
    championships: 4,
    ranking: 5,
    image: "https://source.unsplash.com/300x200/?basketball,team",
    performance: [
      { name: "Wins", value: 50 },
      { name: "Losses", value: 35 },
      { name: "Draws", value: 15 },
    ],
  },
  {
    sport: "Cricket",
    teamName: "Strikers XI",
    championships: 5,
    ranking: 1,
    image: "https://source.unsplash.com/300x200/?cricket,team",
    performance: [
      { name: "Wins", value: 70 },
      { name: "Losses", value: 20 },
      { name: "Draws", value: 10 },
    ],
  },
  {
    sport: "Badminton",
    teamName: "Smashers",
    championships: 3,
    ranking: 3,
    image: "https://source.unsplash.com/300x200/?badminton,team",
    performance: [
      { name: "Wins", value: 55 },
      { name: "Losses", value: 30 },
      { name: "Draws", value: 15 },
    ],
  },
  {
    sport: "Hockey",
    teamName: "Ice Breakers",
    championships: 7,
    ranking: 2,
    image: "https://source.unsplash.com/300x200/?hockey,team",
    performance: [
      { name: "Wins", value: 65 },
      { name: "Losses", value: 20 },
      { name: "Draws", value: 15 },
    ],
  },
  {
    sport: "Archery",
    teamName: "Arrow Elite",
    championships: 4,
    ranking: 4,
    image: "https://source.unsplash.com/300x200/?archery,team",
    performance: [
      { name: "Wins", value: 45 },
      { name: "Losses", value: 40 },
      { name: "Draws", value: 15 },
    ],
  },
  {
    sport: "Boxing",
    teamName: "Iron Fists",
    championships: 8,
    ranking: 1,
    image: "https://source.unsplash.com/300x200/?boxing,team",
    performance: [
      { name: "Wins", value: 75 },
      { name: "Losses", value: 20 },
      { name: "Draws", value: 5 },
    ],
  },
  {
    sport: "Rugby",
    teamName: "Tusk Titans",
    championships: 2,
    ranking: 6,
    image: "https://source.unsplash.com/300x200/?rugby,team",
    performance: [
      { name: "Wins", value: 40 },
      { name: "Losses", value: 50 },
      { name: "Draws", value: 10 },
    ],
  },
];

const COLORS = ["#00C49F", "#FF8042", "#8884d8"];

const TeamStacts = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Team Statistics</h1>
      <div className={styles.grid}>
        {teamStatsData.map((team, index) => (
          <div key={index} className={styles.card}>
            {/* <img 
              src={team.image}
              alt={team.teamName}
              className={styles.image}
            /> */}
            <h2>{team.teamName}</h2>
            <p><strong>Sport:</strong> {team.sport}</p>
            <p><strong>Championships:</strong> {team.championships}</p>
            <p><strong>Ranking:</strong> {team.ranking}</p>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={team.performance}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={60}
                    label
                  >
                    {team.performance.map((entry, i) => (
                      <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
      <Footer/>
    </div>
  );
};

export default TeamStacts;
