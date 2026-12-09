import { useId } from "react";

import Button from "./ui/Button";
import Card from "./ui/Card";

interface GettingStartedStep {
  title: string;
  description: string;
  href: string;
  action: string;
}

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
    href: "/",
    action: "Browse jobs",
  },
];

export default function GettingStarted() {
  const headingId = useId();

  return (
    <Card>
      <section aria-labelledby={headingId}>
        <h2 id={headingId} className="text-lg font-semibold text-foreground">
          Getting started
        </h2>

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
      </section>
    </Card>
  );
}
