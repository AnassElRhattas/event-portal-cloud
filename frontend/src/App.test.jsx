import { describe, expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Event Portal", () => {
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
});
