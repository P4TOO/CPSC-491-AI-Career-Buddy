import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import GettingStarted from "../components/GettingStarted";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: ComponentProps<"a">) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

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
      ["Browse jobs", "/"],
    ];

    for (const [name, href] of links) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });
});
