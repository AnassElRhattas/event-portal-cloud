export default function EventModal({ event, onClose }) {
  if (!event) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section
        className="event-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <img src={event.image} alt={event.title} className="modal-image" />
        <div className="modal-content">
          <span className="event-category modal-category">{event.category}</span>
          <h2 id="modal-title">{event.title}</h2>
          <div className="modal-details">
            <div><span>📅</span><div><small>Date</small><strong>{event.month} {event.day}, {event.year}</strong></div></div>
            <div><span>◷</span><div><small>Time</small><strong>{event.time}</strong></div></div>
            <div><span>📍</span><div><small>Venue</small><strong>{event.venue}</strong></div></div>
          </div>
          <p>{event.description}</p>
          <div className="modal-footer">
            <div><small>Ticket price</small><strong>{event.price} MAD</strong></div>
            <button className="primary-button" onClick={() => alert("Registration demo — no booking service is connected.")}>
              Register now ↗
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
