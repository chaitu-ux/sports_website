import React from "react";
import { playerData } from "../../data/playerData";
import styles from "../../Components/player/PlayerInfo.module.css"
import Footer from "../../Components/layout/Footer";


const PlayerInfo = () => {
  return (
    <div className={styles.container}>
      {Object.entries(playerData).map(([sport, players]) => (
        <div key={sport}>
          <h2 className={styles.heading}>{sport}</h2>
          <div className={styles.cardGrid}>
            {players.map((player, index) => (
              <div className={styles.card} key={index}>
                <img
                  src={player.image}
                  alt={player.name}
                  className={styles.image}
                />
                <h3 className={styles.name}>{player.name}</h3>
                <p className={styles.info}>{player.achievements}</p>
                <p className={styles.team}>{player.team}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
      <Footer/>
    </div>
  );
};

export default PlayerInfo;
