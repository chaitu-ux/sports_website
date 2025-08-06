
import React, { useState } from 'react';
import eventData from '../eventdata/eventData';
import styles from './Event.module.css'; 



const EventCard = ({ event, onClick }) => {
  return (
    <div className={styles.cardWrapper} onClick={() => onClick(event)}>
      <div className={styles.cardInner}>
        <div className={styles.cardFront}>
          <img src={event.image} alt={event.title} className={styles.image} />
          <h3>{event.title}</h3>
        </div>
        <div className={styles.cardBack}>
          <h3>{event.title}</h3>
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Location:</strong> {event.location}</p>
          <p>{event.description.slice(0, 60)}...</p>
        </div>
      </div>
    </div>
  );
};


// Event Details Component
const EventDetails = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <div className={styles.detailsOverlay}>
      <div className={styles.detailsCard}>
        <button className={styles.closeButton} onClick={onClose}>X</button>
        <img src={event.image} alt={event.title} className={styles.detailsImage} />
        <h2>{event.title}</h2>
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Location:</strong> {event.location}</p>
        <p>{event.description}</p>
      </div>
    </div>
  );
};

// Full Event List Component
const EventList = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleCardClick = (event) => {
    setSelectedEvent(event);
  };

  const handleCloseDetails = () => {
    setSelectedEvent(null);
  };

  return (
    <div className={styles.container}>
      <center><h1 className={styles.upcomingHeading}>Upcoming Events</h1></center>
      <div className={styles.grid}>
        {eventData.map((event) => (
          <EventCard key={event.id} event={event} onClick={handleCardClick} />
        ))}
      </div>
      {selectedEvent && <EventDetails event={selectedEvent} onClose={handleCloseDetails} />}
    </div>
  );
};

export default EventList;
