import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { projects } from "./data/data";

beforeEach(() => {
  window.history.replaceState({}, "", "/");
  window.scrollTo = jest.fn();
  window.matchMedia = jest.fn().mockReturnValue({
    matches: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  });
  window.IntersectionObserver = jest
    .fn()
    .mockImplementation(() => ({ observe: jest.fn(), disconnect: jest.fn() }));
});

test.each(["cart-score", "comic-dreamer"])(
  "revealing %s restores its store link and interactive preview",
  (id) => {
    const app = projects.find((p) => p.id === id)!;
    app.stealth = false;
    try {
      window.history.replaceState({}, "", "/projects/" + id);
      render(<App />);
      expect(
        screen.getByRole("link", { name: /View on the App Store/ }),
      ).toHaveAttribute("href", app.appStoreUrl);
      const name = id === "cart-score" ? "Spending" : "Storybook fantasy";
      fireEvent.click(screen.getByRole("button", { name }));
      expect(
        screen.getByRole("img", { name: new RegExp(name) }),
      ).toBeInTheDocument();
    } finally {
      app.stealth = true;
    }
  },
);
test("game links to the live build and Goose is an unbuilt concept", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: /Borrowed Cars/ }));
  expect(
    screen.getByRole("link", { name: /Play Borrowed Cars/ }),
  ).toHaveAttribute("href", "https://borrowedcars.hallai.me/");
  fireEvent.click(screen.getByRole("link", { name: /Group Goose/ }));
  expect(
    screen.getByRole("heading", { name: "Why I stopped" }),
  ).toBeInTheDocument();
  fireEvent.click(
    within(
      screen.getByRole("region", { name: "Pizza night group text demo" }),
    ).getByRole("button", { name: "Passive" }),
  );
  expect(
    screen.getByRole("img", { name: "Passive goose" }),
  ).toBeInTheDocument();
});
test("collection searches projects and opens the concise case study", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "Work" }));
  fireEvent.change(screen.getByRole("searchbox"), {
    target: { value: "LucidQuery" },
  });
  expect(
    screen.getByRole("heading", { name: "LucidQuery" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "FiTrac" }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: /LucidQuery/ }));
  expect(screen.getByRole("heading", { name: "The idea" })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Behind the build" }),
  ).toBeInTheDocument();
  expect(
    screen.getAllByRole("button", { name: /Enlarge LucidQuery screenshot/ }),
  ).toHaveLength(4);
});

test("stealth apps stay off the homepage and out of the collection", () => {
  render(<App />);

  expect(screen.queryByText("Cart Score")).not.toBeInTheDocument();
  expect(screen.queryByText("Comic Dreamer")).not.toBeInTheDocument();
  expect(
    screen.queryByRole("link", { name: /App Store/ }),
  ).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Work" }));
  expect(screen.queryByText("Cart Score")).not.toBeInTheDocument();
  expect(screen.queryByText("Comic Dreamer")).not.toBeInTheDocument();
});

test.each(["cart-score", "comic-dreamer"])(
  "stealth detail route %s hides the case study",
  (id) => {
    window.history.replaceState({}, "", `/projects/${id}`);
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Project not found." }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "The idea" }),
    ).not.toBeInTheDocument();
  },
);

test("the host can confirm and reopen a plan in both views", () => {
  window.history.replaceState({}, "", "/projects/group-goose");
  render(<App />);
  const host = within(
    screen.getByRole("region", { name: "Pizza night admin view" }),
  );
  const guest = within(
    screen.getByRole("region", { name: "Pizza night guest view" }),
  );
  fireEvent.click(host.getByRole("button", { name: "Going" }));
  expect(guest.getByRole("link", { name: /Google Calendar/ })).toHaveAttribute(
    "href",
    expect.stringContaining("projects%2Fgroup-goose"),
  );
  fireEvent.click(host.getByRole("button", { name: "Reopen planning demo" }));
  expect(guest.getByText(/Waiting on Leo/)).toBeInTheDocument();
});
