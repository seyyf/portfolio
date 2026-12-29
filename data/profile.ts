// Who Seyf is. Facts come from the real CV (cv.md). The phone number is intentionally not here:
// it must never appear on the website.

export const profile = {
  name: "Seyf Mejri",
  title: "Fullstack JavaScript Developer",
  location: "Tunis, Tunisia",
  email: "mejri.seyf@gmail.com",
  linkedin: "https://www.linkedin.com/in/seyf-mejri-848a8416b",
  linkedinLabel: "linkedin.com/in/seyf-mejri-848a8416b",
  cvPdf: "/cv/Seyf-Mejri-CV.pdf",

  /** Under the headline. */
  intro:
    "I’m Seyf, a fullstack JavaScript developer in Tunis. For 6 years I’ve built web apps with React, Next.js and Node.js, and I just led the rebuild of a company-wide CRM.",
  /** The sentence that fills in word by word. */
  statement: "Six years, five companies, and one habit: I take a feature all the way, from the database to the button you press.",
  /** Search results and link previews. */
  description:
    "Fullstack JavaScript developer in Tunis with 6 years of experience building React/Next.js frontends and Node.js backends. See the work, read the CV or get in touch.",
  /** The CV's own summary. */
  summary:
    "Fullstack JavaScript developer with 6 years of experience building React/Next.js frontends and Node.js backends for SaaS, ERP, e-commerce and booking products. Recently led the full rebuild of a company CRM from AngularJS to React/TypeScript. Comfortable owning features end to end, from database design to UI and deployment.",
} as const

export const education = [
  { degree: "Master’s in Media Engineering (Web Development)", school: "ISAMM Manouba", dates: "2020 to 2022" },
  { degree: "Bachelor’s in Multimedia Communication", school: "ISAMM Tunis", dates: "2017 to 2020" },
]

export const languages = [
  { name: "Arabic", level: "native" },
  { name: "English", level: "C1" },
  { name: "French", level: "B2" },
]

export const hobbies = ["Playing chess", "Going to the gym"]
