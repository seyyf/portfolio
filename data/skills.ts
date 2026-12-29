// Skills from the CV. No ratings: `level` only says where each one was used.

export type Level = "current" | "earlier" | "toolbox"
export type Area = "Frontend" | "Backend" | "Databases" | "DevOps" | "Tools"
/** `cv` is the longer wording used on the CV page. */
export type Skill = { name: string; area: Area; level: Level; cv?: string }

export const skills: Skill[] = [
  { name: "React", area: "Frontend", level: "current" },
  { name: "TypeScript", area: "Frontend", level: "current" },
  { name: "JavaScript", area: "Frontend", level: "current" },
  { name: "shadcn/ui", area: "Frontend", level: "current" },
  { name: "Node.js", area: "Backend", level: "current" },
  { name: "PHP", area: "Backend", level: "current" },
  { name: "REST APIs", area: "Backend", level: "current" },
  { name: "MongoDB", area: "Databases", level: "current" },
  { name: "MySQL", area: "Databases", level: "current" },
  { name: "Docker", area: "DevOps", level: "current" },
  { name: "GitLab CI/CD", area: "DevOps", level: "current" },
  { name: "DigitalOcean", area: "DevOps", level: "current" },
  { name: "Git", area: "Tools", level: "current", cv: "Git (GitHub, GitLab, Bitbucket)" },
  { name: "Next.js", area: "Frontend", level: "earlier" },
  { name: "React Query", area: "Frontend", level: "earlier" },
  { name: "Tailwind CSS", area: "Frontend", level: "earlier" },
  { name: "Angular", area: "Frontend", level: "earlier" },
  { name: "PWAs", area: "Frontend", level: "earlier" },
  { name: "Express", area: "Backend", level: "earlier" },
  { name: "Vue.js", area: "Frontend", level: "toolbox" },
  { name: "NestJS", area: "Backend", level: "toolbox" },
  { name: "PostgreSQL", area: "Databases", level: "toolbox" },
  { name: "AI-assisted development", area: "Tools", level: "toolbox", cv: "AI-assisted development (Claude, Codex, OpenAI API)" },
]

export const areas: Area[] = ["Frontend", "Backend", "Databases", "DevOps", "Tools"]
