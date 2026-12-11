import { deepStrictEqual, strictEqual } from "node:assert";
import { normalizeSkills } from "./skills.ts";
import { createProfileHandler } from "../profile/handler.ts";
import { createResumeHandler } from "../resume/handler.ts";
import { createJobsHandler } from "../jobs/handler.ts";
import type { AuthContext } from "./auth.ts";
import type { CareerProfile } from "./profile/repository.ts";
import type { ResumeSkills } from "./resume/repository.ts";
const cases = [
  { name: "new skill", existing: [], imported: ["SQL"], expected: ["SQL"] },
  {
    name: "case duplicate",
    existing: ["SQL"],
    imported: ["sql"],
    expected: ["SQL"],
  },
  {
    name: "alias duplicate",
    existing: ["js"],
    imported: ["JavaScript"],
    expected: ["JavaScript"],
  },
  { name: "empty resume", existing: ["SQL"], imported: [], expected: ["SQL"] },
  {
    name: "unknown skill",
    existing: [],
    imported: ["Quantum widgets"],
    expected: ["Quantum widgets"],
  },
  {
    name: "multiple skills",
    existing: ["SQL"],
    imported: ["Python", "React"],
    expected: ["SQL", "Python", "React"],
  },
  {
    name: "whitespace",
    existing: [],
    imported: ["  SQL  "],
    expected: ["SQL"],
  },
  {
    name: "empty profile and resume",
    existing: [],
    imported: [],
    expected: [],
  },
];
for (const c of cases) {
  Deno.test(`resume/profile/jobs handoff: ${c.name}`, async () => {
    const auth = { userId: "a", db: null } as unknown as AuthContext;
    const authenticate = () => Promise.resolve(auth);
    let profile: CareerProfile | null = null;
    const store = {
      findByUser: () => Promise.resolve(profile),
      upsertForUser: (
        userId: string,
        input: Omit<
          CareerProfile,
          "id" | "user_id" | "created_at" | "updated_at"
        >,
      ) =>
        Promise.resolve(
          profile = {
            ...input,
            id: "p",
            user_id: userId,
            created_at: "now",
            updated_at: "now",
          },
        ),
    };
    const profileHandler = createProfileHandler({
      authenticate,
      store: () => store,
    });
    const saved: ResumeSkills = {
      filename: "resume.pdf",
      skills: normalizeSkills(c.imported),
      updatedAt: "now",
    };
    const resume = createResumeHandler({
      rateLimit: () => Promise.resolve(),
      authenticate,
      store: () => ({
        load: () => Promise.resolve(saved),
        save: () => Promise.resolve(),
      }),
    });
    const job = {
      id: "j",
      title: "Engineer",
      description: "",
      category: "Engineering",
      required_skills: c.expected.map((name) => ({ name })),
      created_at: "now",
      updated_at: "now",
    };
    const jobs = createJobsHandler({
      authenticate,
      publicDb: () => auth.db,
      profiles: () => store,
      jobs: () => ({
        list: () => Promise.resolve([job]),
        findById: () => Promise.resolve(job),
      }),
    });
    const post = (skills: string[]) =>
      profileHandler(
        new Request("http://localhost/profile", {
          method: "POST",
          body: JSON.stringify({
            target_career: "Engineer",
            experience_level: "beginner",
            skills,
            learning_preferences: ["videos"],
            weekly_availability_hours: 5,
          }),
        }),
      );
    if (c.existing.length > 0) {
      strictEqual((await post(c.existing)).status, 201);
    }
    const jobUrl = "http://localhost/jobs/00000000-0000-4000-8000-000000000001";
    const before = await (await jobs(new Request(jobUrl))).json();
    const imported =
      (await (await resume(new Request("http://localhost/resume/skills")))
        .json()).data.skills;
    for (const skill of imported) {
      deepStrictEqual(Object.keys(skill).sort(), ["key", "name"]);
    }
    const merged = [
      ...c.existing,
      ...imported.map((s: { name: string }) => s.name),
    ];
    const save = await post(merged);
    if (merged.length === 0) {
      strictEqual(save.status, 400);
      strictEqual((await save.json()).error.code, "VALIDATION_ERROR");
      strictEqual(
        (await (await profileHandler(new Request("http://localhost/profile")))
          .json()).data,
        null,
      );
      return;
    }
    strictEqual(save.status, 201);
    const actual =
      (await (await profileHandler(new Request("http://localhost/profile")))
        .json()).data.skills;
    deepStrictEqual(actual, c.expected);
    const after = (await (await jobs(new Request(jobUrl))).json()).data
      .match;
    deepStrictEqual(after.matched, normalizeSkills(c.expected));
    strictEqual(after.score, 100);
    if (c.name === "new skill") strictEqual(before.data.match, undefined);
  });
}
