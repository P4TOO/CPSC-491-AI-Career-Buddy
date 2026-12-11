import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import DashboardPage from "../app/dashboard/page";

const { getCareerProfile, getProjects } = vi.hoisted(() => ({
  getCareerProfile: vi.fn(),
  getProjects: vi.fn(),
}));
vi.mock("../lib/careerProfile", () => ({ getCareerProfile }));
vi.mock("../lib/projects", () => ({ getProjects }));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: ComponentProps<"a">) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("DashboardPage getting started", () => {
  it("shows the Getting Started panel with its four steps", async () => {
    getCareerProfile.mockResolvedValue(null);
    getProjects.mockResolvedValue([]);
    render(<DashboardPage />);

    const panel = screen.getByRole("region", { name: "Getting started" });

    expect(within(panel).getAllByRole("listitem")).toHaveLength(4);
    expect(
      within(panel).getByRole("link", { name: "Set up profile" }),
    ).toHaveAttribute("href", "/onboarding");
    expect(await screen.findByText("Portfolio projects")).toBeInTheDocument();
  });

  it("replaces the old Quick start card", async () => {
    getCareerProfile.mockResolvedValue(null);
    getProjects.mockResolvedValue([]);
    render(<DashboardPage />);

    expect(await screen.findByText("Portfolio projects")).toBeInTheDocument();
    expect(screen.queryByText("Quick start")).not.toBeInTheDocument();
  });
});
