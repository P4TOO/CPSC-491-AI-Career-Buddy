"use client";

import { useId, useSyncExternalStore } from "react";

import Button from "./ui/Button";
import Card from "./ui/Card";

interface GettingStartedStep {
  title: string;
  description: string;
  href: string;
  action: string;
}

export const GETTING_STARTED_STORAGE_KEY = "careerBuddy.gettingStartedHidden";

export const gettingStartedSteps: GettingStartedStep[] = [
  {
    title: "Set up your career profile",
    description:
      "Add your target career, experience level, skills, and how many hours a week you can spend learning.",
    href: "/onboarding",
    action: "Set up profile",
  },
  {
    title: "Upload your resume",
    description:
      "Upload a PDF or DOCX (up to 5 MB) to find the skills on your resume and get AI feedback.",
    href: "/resume",
    action: "Upload resume",
  },
  {
    title: "Add a portfolio project",
    description:
      "Record a project and the skills it shows. Completed projects count as evidence of your skills.",
    href: "/projects/new",
    action: "Add project",
  },
  {
    title: "Check your job matches",
    description:
      "Browse jobs and see which required skills you already have and which ones you still need.",
    href: "/jobs",
    action: "Browse jobs",
  },
];

// Used when storage is blocked, so the toggle still works for this visit.
let hiddenInMemory = false;
const listeners = new Set<() => void>();

function readHidden(): boolean {
  try {
    return window.localStorage.getItem(GETTING_STARTED_STORAGE_KEY) === "true";
  } catch {
    return hiddenInMemory;
  }
}

function saveHidden(hidden: boolean) {
  hiddenInMemory = hidden;
  try {
    if (hidden) {
      window.localStorage.setItem(GETTING_STARTED_STORAGE_KEY, "true");
    } else {
      window.localStorage.removeItem(GETTING_STARTED_STORAGE_KEY);
    }
  } catch {
    // Storage can be blocked by the browser. hiddenInMemory covers this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

// The server has no saved choice, so it always renders the guide open.
function getServerHidden() {
  return false;
}

export default function GettingStarted() {
  const headingId = useId();
  const contentId = useId();
  const hidden = useSyncExternalStore(subscribe, readHidden, getServerHidden);

  return (
    <Card>
      <section aria-labelledby={headingId}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 id={headingId} className="text-lg font-semibold text-foreground">
            Getting started
          </h2>

          <Button
            type="button"
            variant="secondary"
            onClick={() => saveHidden(!hidden)}
            aria-expanded={!hidden}
            aria-controls={contentId}
          >
            {hidden ? "Show guide" : "Hide guide"}
          </Button>
        </div>

        <div id={contentId} hidden={hidden}>
          <p className="mt-2 text-sm text-muted">
            New to Career Buddy? Follow these steps in order.
          </p>

          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gettingStartedSteps.map((step, index) => (
              <li
                key={step.href}
                className="flex flex-col rounded-2xl border border-line bg-background p-5"
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                  Step {index + 1}
                </p>

                <h3 className="mt-2 text-base font-semibold text-foreground">
                  {step.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                  {step.description}
                </p>

                <Button href={step.href} variant="secondary" className="mt-4 w-fit">
                  {step.action}
                </Button>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Card>
  );
}
