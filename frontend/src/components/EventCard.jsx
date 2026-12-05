export default function EventCard({ event, onSelect, isFavorite, onToggleFavorite }) {
  return (
    <article className="event-card">
      <div className="event-image-wrap">
        <img src={event.image} alt={event.title} className="event-image" loading="lazy" onError={(e) => { if (!e.currentTarget.src.endsWith("/event-placeholder.svg")) e.currentTarget.src = "/event-placeholder.svg"; }} />
        <span className="event-category">{event.category}</span>
        <button type="button" className="favorite-button" aria-label={`Favorite ${event.title}`} aria-pressed={isFavorite} onClick={() => onToggleFavorite(event.id)}><span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span></button>
        <div className="event-date" aria-label={`${event.month} ${event.day}`}>
          <span>{event.month}</span>
          <strong>{event.day}</strong>
        </div>
      </div>

      <div className="event-card-content">
        <div className="event-meta">
          <span className="event-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {event.time}
          </span>
          <span className="event-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {event.location}
          </span>
        </div>

        <h3>{event.title}</h3>

        <div className="event-card-footer">
          <div className="event-price">
            <small>Starting from</small>
            <strong>{event.price} MAD</strong>
          </div>
          <button type="button" className="details-button" onClick={() => onSelect(event)}>
            Explore <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  );
}
