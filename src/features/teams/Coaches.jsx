import React from "react";
import styles from "./Coaches.module.css";
import Footer from "../../components/layout/Footer";

const coaches = [
  {
    name: "Pep Guardiola",
    sport: "Football",
    team: "Manchester City",
    image: "https://i.pinimg.com/736x/fd/15/60/fd1560c20db0bc2bd93db01d5aecd194.jpg",
    achievements: "Premier League Winner, UEFA Champions League Winner",
  },
  {
    name: "Phil Jackson",
    sport: "Basketball",
    team: "Chicago Bulls / LA Lakers",
    image: "https://i.pinimg.com/736x/2c/17/26/2c17267735497f2d07dc2b85bf3753aa.jpg",
    achievements: "11× NBA Champion Coach, NBA Hall of Fame",
  },
  {
    name: "Ravi Shastri",
    sport: "Cricket",
    team: "India",
    image: "https://i.pinimg.com/736x/9c/fd/48/9cfd4837c4f38c04fd5f5c206a9df241.jpg",
    achievements: "Former Indian Head Coach, Champions Trophy Winner",
  },
  {
    name: "Pullela Gopichand",
    sport: "Badminton",
    team: "India",
    image: "https://i.pinimg.com/736x/68/62/d9/6862d9937f6fafffb8b536bfe7de7387.jpg",
    achievements: "Coach of Olympic medalists PV Sindhu & Saina Nehwal",
  },
  {
    name: "Mike Babcock",
    sport: "Hockey",
    team: "Canada",
    image: "https://i.pinimg.com/736x/81/17/a9/8117a9f6c4985c73a1cff91ee026af69.jpg",
    achievements: "Olympic Gold Medal Coach, Stanley Cup Champion",
  },
  {
    name: "Park Young-sook",
    sport: "Archery",
    team: "South Korea",
    image: "https://bhutanolympiccommittee.org/wp-content/uploads/2025/01/2R8A0550-min-scaled.jpg",
    achievements: "Legendary coach behind multiple Olympic gold medals",
  },
  {
    name: "Freddie Roach",
    sport: "Boxing",
    team: "Wild Card Boxing Club",
    image: "https://i.pinimg.com/736x/55/e0/20/55e02064b0da5d95e52a60740bebd724.jpg",
    achievements: "Trainer of champions like Manny Pacquiao",
  },
  {
    name: "Eddie Jones",
    sport: "Rugby",
    team: "England",
    image: "https://i.pinimg.com/736x/e1/6a/48/e16a48bfcb8798404869f14a067f59c9.jpg",
    achievements: "Led England to Rugby World Cup Final 2019",
  },
];

const Coaches = () => {
  return (
    <div className={styles.coachesContainer}>
      <h1 className={styles.heading}>Top Coaches</h1>
      <div className={styles.coachGrid}>
        {coaches.map((coach, index) => (
          <div key={index} className={styles.card}>
            <img src={coach.image} alt={coach.name} className={styles.image} />
            <h2>{coach.name}</h2>
            <p><strong>Sport:</strong> {coach.sport}</p>
            <p><strong>Team:</strong> {coach.team}</p>
            <p><strong>Achievements:</strong> {coach.achievements}</p>
          </div>
        ))}
      </div>
      <Footer/>
    </div>
  );
};

export default Coaches;
