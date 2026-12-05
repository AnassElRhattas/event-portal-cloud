import { useEffect, useRef, useState } from "react";

export default function EventModal({ event, onClose }) {
  const [registeredEventId, setRegisteredEventId] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!event) return undefined;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const isRegistered = registeredEventId === event.id;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section
        className="event-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <img src={event.image} alt={event.title} className="modal-image" />

        <div className="modal-content">
          <span className="event-category modal-category">{event.category}</span>
          <h2 id="modal-title">{event.title}</h2>

          <div className="modal-details">
            <div className="modal-detail-item">
              <svg className="modal-detail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <div>
                <small>Date</small>
                <strong>{event.month} {event.day}, {event.year}</strong>
              </div>
            </div>

            <div className="modal-detail-item">
              <svg className="modal-detail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <div>
                <small>Time</small>
                <strong>{event.time}</strong>
              </div>
            </div>

            <div className="modal-detail-item">
              <svg className="modal-detail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <small>Venue</small>
                <strong>{event.venue}</strong>
              </div>
            </div>
          </div>

          <p>{event.description}</p>

          <div className="modal-footer">
            <div>
              <small>Ticket price</small>
              <strong>{event.price} MAD</strong>
            </div>
            <button
              type="button"
              className="primary-button"
              onClick={() => setRegisteredEventId(event.id)}
            >
              {isRegistered ? "Registered ✓" : "Register now ↗"}
            </button>
          </div>

          {isRegistered && (
            <div className="registration-banner" role="status">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span>Spot reserved in demo mode only — no actual reservation or payment has been made.</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
