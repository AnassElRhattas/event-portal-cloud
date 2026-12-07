import { useCallback, useEffect, useMemo, useState } from "react";
import EventCard from "./components/EventCard";
import EventModal from "./components/EventModal";
import { events } from "./data/events";
import "./App.css";

const buildVersion = import.meta.env.VITE_APP_VERSION?.slice(0, 7) || "local";

const categories = ["All events", ...new Set(events.map((event) => event.category))];
const cities = [...new Set(events.map((event) => event.location))].sort();
const favoritesKey = "evently-favorites-v1";
const environment = import.meta.env.VITE_APP_ENV || "Local development";
const monthOrder = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function dateOrder(event) {
  return Number(event.year) * 10000 + (monthOrder.indexOf(event.month) + 1) * 100 + Number(event.day);
}

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(favoritesKey) || "[]");
    return Array.isArray(saved) ? events.filter((event) => saved.includes(event.id)).map((event) => event.id) : [];
  } catch {
    return [];
  }
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All events");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [city, setCity] = useState("");
  const [sort, setSort] = useState("date");
  const [favorites, setFavorites] = useState(loadFavorites);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const closeEvent = useCallback(() => setSelectedEvent(null), []);

  useEffect(() => {
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    } catch {
      // The portal remains usable when browser storage is unavailable.
    }
  }, [favorites]);

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function resetFilters() {
    setSearch("");
    setCategory("All events");
    setCity("");
    setSort("date");
    setOnlyFavorites(false);
  }

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory = category === "All events" || event.category === category;
      const query = search.toLowerCase().trim();
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch &&
        (!city || event.location === city) &&
        (!onlyFavorites || favorites.includes(event.id));
    }).sort((first, second) => {
      if (sort === "price-asc") return first.price - second.price || dateOrder(first) - dateOrder(second);
      if (sort === "price-desc") return second.price - first.price || dateOrder(first) - dateOrder(second);
      return dateOrder(first) - dateOrder(second);
    });
  }, [search, category, city, sort, onlyFavorites, favorites]);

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
              Discovere moments<br />that <span>matter.</span>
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

          <div className="catalog-controls">
            <label className="catalog-field">
              <span>City</span>
              <select value={city} onChange={(event) => setCity(event.target.value)}>
                <option value="">All cities</option>
                {cities.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="catalog-field">
              <span>Sort by</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="date">Date (earliest first)</option>
                <option value="price-asc">Price (low to high)</option>
                <option value="price-desc">Price (high to low)</option>
              </select>
            </label>
            <button type="button" className={`filter-button ${onlyFavorites ? "filter-active" : ""}`} aria-pressed={onlyFavorites} onClick={() => setOnlyFavorites((value) => !value)}>
              My favorites ({favorites.length})
            </button>
            <button type="button" className="filter-button" onClick={resetFilters}>Reset filters</button>
          </div>

          <div className="events-grid">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} onSelect={setSelectedEvent} isFavorite={favorites.includes(event.id)} onToggleFavorite={toggleFavorite} />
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
                onClick={resetFilters}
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
        <span className="build-info"><span>{environment}</span> · Build {buildVersion}</span>
      </footer>

      <EventModal event={selectedEvent} onClose={closeEvent} />
    </div>
  );
}

export default App;
