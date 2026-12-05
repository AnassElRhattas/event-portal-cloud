import { useMemo, useState } from "react";
import EventCard from "./components/EventCard";
import EventModal from "./components/EventModal";
import { events } from "./data/events";
import "./App.css";

const buildVersion = import.meta.env.VITE_APP_VERSION?.slice(0, 7) || "local";

const categories = ["All events", "Technology", "Business", "Design", "Music"];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All events");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory = category === "All events" || event.category === category;
      const query = search.toLowerCase().trim();
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const formatStat = (count) => String(count).padStart(2, "0");

  return (
    <div className="app-shell">
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">E</span> evently<span className="brand-dot">.</span>
        </a>
        <div className="nav-links">
          <a href="#discover" className="nav-active">Discover</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-cta" href="#discover">
          Explore events <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-bg-orb orb-one" aria-hidden="true"></div>
          <div className="hero-bg-orb orb-two" aria-hidden="true"></div>
          <div className="hero-content">
            <div className="hero-label">
              <span className="pulse" aria-hidden="true"></span>
              YOUR CITY. YOUR EXPERIENCES.
            </div>
            <h1>
              Discover moments<br />that <span>matter.</span>
            </h1>
            <p>
              Find the experiences, people and ideas that make every moment memorable. Explore our demonstration catalog; events and bookings are illustrative.
            </p>
            <a href="#discover" className="hero-button">
              Discover events <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-side-note">
            <div className="hero-stat">
              <strong>{formatStat(events.length)}</strong>
              <span>CURATED EVENTS</span>
            </div>
            <div className="hero-stat">
              <strong>{formatStat(categories.length - 1)}</strong>
              <span>CATEGORIES</span>
            </div>
          </div>
        </section>

        <section className="discover-section" id="discover">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">EXPLORE EXPERIENCES</span>
              <h2>
                Upcoming events<span className="brand-dot">.</span>
              </h2>
            </div>
            <span className="event-count" aria-live="polite">
              {filteredEvents.length} {filteredEvents.length === 1 ? "EVENT" : "EVENTS"} FOUND
            </span>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <span className="search-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                type="search"
                aria-label="Search events"
                placeholder="Search events, cities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                >
                  ×
                </button>
              )}
            </div>

            <div className="category-filters" role="group" aria-label="Event categories">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  className={`filter-button ${category === item ? "filter-active" : ""}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="events-grid">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} onSelect={setSelectedEvent} />
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="empty-state" role="status">
              <div className="empty-state-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <h3>No events found</h3>
              <p>Try another search or category.</p>
              <button
                type="button"
                className="details-button"
                onClick={() => {
                  setSearch("");
                  setCategory("All events");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="about-strip" id="about">
          <div>
            <span className="section-eyebrow">MADE FOR THE CURIOUS</span>
            <h2>
              Make time for<br />
              <span>something new.</span>
            </h2>
          </div>
          <p>
            From inspiring talks to unforgettable nights, discover what is happening around you and make it count.
          </p>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="brand">
          <span className="brand-icon">E</span> evently<span className="brand-dot">.</span>
        </a>
        <span>Discover more. Experience more.</span>
        <span>© 2026 Evently · Build {buildVersion}</span>
      </footer>

      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}

export default App;
