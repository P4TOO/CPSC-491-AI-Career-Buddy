import "@testing-library/jest-dom/vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import GettingStarted, {
  GETTING_STARTED_STORAGE_KEY,
} from "../components/GettingStarted";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: ComponentProps<"a">) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

// Newer Node versions ship their own localStorage, which hides jsdom's,
// so each test gets a fresh in-memory one.
function installMemoryStorage() {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key),
    clear: () => values.clear(),
  };
  Object.defineProperty(window, "localStorage", {
    value: storage,
    configurable: true,
  });
}

beforeEach(() => {
  installMemoryStorage();
});

afterEach(() => {
  cleanup();
});

describe("GettingStarted help panel", () => {
  it("is a labelled region with a heading", () => {
    render(<GettingStarted />);

    expect(
      screen.getByRole("region", { name: "Getting started" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Getting started" }),
    ).toBeInTheDocument();
  });

  it("lists the four steps in demo order", () => {
    render(<GettingStarted />);

    const steps = within(screen.getByRole("list")).getAllByRole("listitem");

    expect(steps).toHaveLength(4);
    expect(
      steps.map(
        (step) => within(step).getByRole("heading", { level: 3 }).textContent,
      ),
    ).toEqual([
      "Set up your career profile",
      "Upload your resume",
      "Add a portfolio project",
      "Check your job matches",
    ]);
  });

  it("links each step to the right page", () => {
    render(<GettingStarted />);

    const links: Array<[string, string]> = [
      ["Set up profile", "/onboarding"],
      ["Upload resume", "/resume"],
      ["Add project", "/projects/new"],
      ["Browse jobs", "/jobs"],
    ];

    for (const [name, href] of links) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("hides and shows the steps with one button", () => {
    render(<GettingStarted />);

    const hide = screen.getByRole("button", { name: "Hide guide" });
    expect(hide).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("list")).toBeVisible();

    fireEvent.click(hide);

    const show = screen.getByRole("button", { name: "Show guide" });
    expect(show).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Getting started" }),
    ).toBeInTheDocument();

    fireEvent.click(show);

    expect(
      screen.getByRole("button", { name: "Hide guide" }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("list")).toBeVisible();
  });

  it("points the button at the content it controls", () => {
    render(<GettingStarted />);

    const button = screen.getByRole("button", { name: "Hide guide" });
    const contentId = button.getAttribute("aria-controls");

    expect(contentId).toBeTruthy();
    expect(document.getElementById(contentId!)).toContainElement(
      screen.getByRole("list"),
    );
  });

  it("remembers that the guide was hidden", async () => {
    const first = render(<GettingStarted />);
    fireEvent.click(screen.getByRole("button", { name: "Hide guide" }));
    expect(window.localStorage.getItem(GETTING_STARTED_STORAGE_KEY)).toBe(
      "true",
    );
    first.unmount();

    render(<GettingStarted />);

    expect(
      await screen.findByRole("button", { name: "Show guide" }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("clears the saved choice when the guide is shown again", () => {
    window.localStorage.setItem(GETTING_STARTED_STORAGE_KEY, "true");
    render(<GettingStarted />);

    fireEvent.click(screen.getByRole("button", { name: "Show guide" }));

    expect(
      window.localStorage.getItem(GETTING_STARTED_STORAGE_KEY),
    ).toBeNull();
  });

  it("still hides and shows when storage is blocked", () => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("blocked");
      },
      configurable: true,
    });
    render(<GettingStarted />);

    fireEvent.click(screen.getByRole("button", { name: "Hide guide" }));
    expect(screen.queryByRole("list")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Show guide" }));
    expect(screen.getByRole("list")).toBeVisible();
  });
});
