import { beforeEach, describe, expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { events } from "./data/events";

describe("Event Portal", () => {
  beforeEach(() => localStorage.clear());
  test("displays the events catalog", () => {
    render(<App />);

    expect(screen.getByText("Future of AI Summit")).toBeInTheDocument();
    expect(screen.getByText("Creative Design Week")).toBeInTheDocument();
    expect(screen.getByText("Startup Growth Forum")).toBeInTheDocument();
  });

  test("searches for an event by title", async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByRole("searchbox", {
      name: /search events/i,
    });

    await user.type(searchInput, "Future of AI");

    expect(screen.getByText("Future of AI Summit")).toBeInTheDocument();
    expect(screen.queryByText("Creative Design Week")).not.toBeInTheDocument();
  });

  test("filters events by category", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Technology" }));

    expect(screen.getByText("Future of AI Summit")).toBeInTheDocument();
    expect(screen.getByText("Developer Community Meetup")).toBeInTheDocument();
    expect(screen.queryByText("Creative Design Week")).not.toBeInTheDocument();
  });

  test("opens event details", async () => {
    const user = userEvent.setup();
    render(<App />);

    const eventCard = screen.getByText("Future of AI Summit").closest("article");

    await user.click(
      within(eventCard).getByRole("button", { name: /explore/i })
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText(/technopark casablanca/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /register now/i })).toBeInTheDocument();
  });

  test("shows empty state when no events match", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(
      screen.getByRole("searchbox", { name: /search events/i }),
      "This event does not exist"
    );

    expect(screen.getByText("No events found")).toBeInTheDocument();
  });

  test("confirms registration inline and closes modal with Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    const eventCard = screen.getByText("Future of AI Summit").closest("article");
    await user.click(within(eventCard).getByRole("button", { name: /explore/i }));

    await user.click(screen.getByRole("button", { name: /register now/i }));
    expect(screen.getByText(/spot reserved/i)).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  test("combines city search and category, then resets filters", async () => {
    const user = userEvent.setup();
    render(<App />);
    const search = screen.getByRole("searchbox", { name: /search events/i });
    await user.type(search, "Casablanca");
    await user.click(screen.getByRole("button", { name: "Technology" }));
    expect(screen.getByText("Future of AI Summit")).toBeInTheDocument();
    expect(screen.queryByText("Digital Marketing Masterclass")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Music" }));
    expect(screen.getByText("No events found")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /clear filters/i }));
    expect(search).toHaveValue("");
    expect(screen.getByRole("button", { name: "All events" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Creative Design Week")).toBeInTheDocument();
  });

  test("keeps the catalog publishable with unique ids and valid required fields", () => {
    expect(events.length).toBeGreaterThan(0);
    expect(new Set(events.map((event) => event.id)).size).toBe(events.length);
    for (const event of events) {
      for (const key of ["title", "category", "day", "month", "year", "location", "venue", "time", "description", "image"]) {
        expect(typeof event[key]).toBe("string");
        expect(event[key].trim()).not.toBe("");
      }
      expect(Number.isFinite(event.price)).toBe(true);
      expect(event.price).toBeGreaterThanOrEqual(0);
    }
  });

  test("filters by city and sorts by price", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByRole("combobox", { name: "City" }), "Casablanca, Morocco");
    await user.selectOptions(screen.getByRole("combobox", { name: "Sort by" }), "price-asc");
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(2);
    expect(within(cards[0]).getByText("Digital Marketing Masterclass")).toBeInTheDocument();
    await user.selectOptions(screen.getByRole("combobox", { name: "Sort by" }), "price-desc");
    expect(within(screen.getAllByRole("article")[0]).getByText("Future of AI Summit")).toBeInTheDocument();
  });

  test("saves favorites locally, restores them and filters the catalog", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(screen.getByRole("button", { name: "Favorite Future of AI Summit" }));
    expect(screen.getByRole("button", { name: "My favorites (1)" })).toBeInTheDocument();
    unmount();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "My favorites (1)" }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Favorite Future of AI Summit" })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "Favorite Future of AI Summit" }));
    expect(screen.getByText("No events found")).toBeInTheDocument();
  });

  test("restores keyboard focus when closing event details", async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = within(screen.getByText("Future of AI Summit").closest("article")).getByRole("button", { name: /explore/i });
    await user.click(trigger);
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByRole("button", { name: /register now/i })).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(trigger).toHaveFocus();
  });

  test("keeps separate demo registrations during the session", async () => {
    const user = userEvent.setup();
    render(<App />);
    for (const title of ["Future of AI Summit", "Creative Design Week"]) {
      await user.click(within(screen.getByText(title).closest("article")).getByRole("button", { name: /explore/i }));
      await user.click(screen.getByRole("button", { name: /register now/i }));
      expect(screen.getByRole("button", { name: /registered \(demo\)/i })).toBeDisabled();
      await user.keyboard("{Escape}");
    }
    await user.click(within(screen.getByText("Future of AI Summit").closest("article")).getByRole("button", { name: /explore/i }));
    expect(screen.getByRole("button", { name: /registered \(demo\)/i })).toBeDisabled();
  });
});
