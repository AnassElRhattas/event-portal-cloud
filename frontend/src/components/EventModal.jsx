import { useEffect, useRef, useState } from "react";

export default function EventModal({ event, onClose }) {
  const [registeredEventIds, setRegisteredEventIds] = useState([]);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!event) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const focusable = [...(modalRef.current?.querySelectorAll("button:not([disabled]), a[href], input, select, textarea, [tabindex='0']") || [])];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [event, onClose]);

  if (!event) return null;

  const isRegistered = registeredEventIds.includes(event.id);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section
        ref={modalRef}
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

        <img src={event.image} alt={event.title} className="modal-image" onError={(e) => { if (!e.currentTarget.src.endsWith("/event-placeholder.svg")) e.currentTarget.src = "/event-placeholder.svg"; }} />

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
              disabled={isRegistered}
              onClick={() => setRegisteredEventIds((current) => [...current, event.id])}
            >
              {isRegistered ? "Registered (demo) ✓" : "Register now (demo) ↗"}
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
