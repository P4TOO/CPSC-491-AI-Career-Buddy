# Express retirement test mapping (review required)
| Legacy test | Replacement coverage |
|---|---|
| controllers/careerProfile.test.ts | profile/handler_test.ts |
| controllers/jobs.test.ts | jobs/handler_test.ts |
| controllers/projects.test.ts | projects/handler_test.ts |
| controllers/resumes.test.ts | resume/handler_test.ts |
| database/__tests__/resumeRepository.test.ts | resume/handler_test.ts (mock storage; live parity pending) |
| entities/projectValidation.test.ts | _shared/projects/validate_test.ts |
| services/__tests__/jobMatching.test.ts | _shared/jobs/matching_test.ts |
| services/__tests__/projectSkillEvidence.test.ts | _shared/projects/skillEvidence_test.ts |
| services/__tests__/resume.test.ts | _shared/resume/skills_test.ts, validate_test.ts, resume/handler_test.ts |
| utils/skills.test.ts, skillGap.test.ts | roadmap/logic_test.ts, _shared/handoff_test.ts (full parity pending) |
Paths on right are relative to supabase/functions. Mapping is by behavior area, not verified assertion-by-assertion. Do not claim green CI until run.
