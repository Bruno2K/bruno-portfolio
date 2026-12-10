import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { getExperience } from "../src/content/experience.ts";
import { professionalCases } from "../src/content/professional-cases.ts";
import { resumePath, site } from "../src/content/site.ts";
import { experienceCasePath, localizePath } from "../src/i18n/routing.ts";

const portfolio = "https://portfolio.brunoalgumacoisa.com";
const career = getExperience("en").map(({ cases, ...phase }) => ({
  ...phase,
  cases: cases.map((slug) => {
    const entry = professionalCases.find((item) => item.slug === slug);
    if (!entry) throw new Error(`Unknown résumé case: ${slug}`);
    return {
      label: entry.copy.en.title,
      url: `${portfolio}${localizePath("en", experienceCasePath(slug))}`,
    };
  }),
}));

const outcomes = [
  "Restructured the Node.js backend, rebuilt routing in Python, and chose MariaDB for relational reporting. Support operators and administrators used the dashboard to track queues, service levels, abandonment, and handling time.",
  "Replaced manual or semi-manual survey sends with a scheduled Python workflow for SFTP intake, SMS dispatch, weekly follow-up, and NPS reporting. Multiple divisions of one client reused the modules.",
];

const contents = {
  name: site.name,
  role: site.role,
  contact: [
    { label: site.contactEmail, url: `mailto:${site.contactEmail}` },
    { label: "Portfolio", url: `${portfolio}/en` },
    { label: "GitHub", url: site.social.github },
    { label: "LinkedIn", url: site.social.linkedin },
  ],
  location: "Brazil | Open to remote roles",
  profile:
    "I build and modernize backend systems for customer support and business operations. My work spans APIs, relational data models, integrations, and the technical direction of engineering teams.",
  career,
  outcomes,
  skills: "TypeScript, Node.js, Python, SQL, PostgreSQL, MariaDB, Redis, Docker, REST APIs, Socket.IO, SFTP",
};

const output = fileURLToPath(new URL(`../public${resumePath}`, import.meta.url));
const renderer = fileURLToPath(new URL("./render-resume.py", import.meta.url));
const result = spawnSync("python3", [renderer, output], {
  input: JSON.stringify(contents),
  encoding: "utf8",
  stdio: ["pipe", "inherit", "inherit"],
});

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
