
export default function EventCard({ event, onSelect }) {
  return (
    <article className="event-card">
      <div className="event-image-wrap">
        <img src={event.image} alt={event.title} className="event-image" />
        <span className="event-category">{event.category}</span>
        <div className="event-date">
          <span>{event.month}</span>
          <strong>{event.day}</strong>
        </div>
      </div>

      <div className="event-card-content">
        <div className="event-meta">
          <span>◷ {event.time}</span>
          <span>♧ {event.location}</span>
        </div>
        <h3>{event.title}</h3>
        <div className="event-card-footer">
          <div className="event-price">
            <small>Starting from</small>
            <strong>{event.price} MAD</strong>
          </div>
          <button className="details-button" onClick={() => onSelect(event)}>
            Explore <span>↗</span>
          </button>
        </div>
      </div>
    </article>
  );
}

