export type ExperiencePhase = {
  period: string;
  title: string;
  context: string;
  summary: string;
  focus: string;
};

export const experience: ExperiencePhase[] = [
  {
    period: "Current phase",
    title: "Hands-on Software Engineering & Systems Maintenance",
    context: "Private-sector Software Engineering",
    summary:
      "Work directly on end-to-end delivery and maintenance of business systems and build independent projects. Focus on backend reliability and integrations, with review and testing as part of AI-assisted development.",
    focus: "Implementation · Maintenance · Reliability · AI-assisted",
  },
  {
    period: "Leadership phase",
    title: "Engineering Leadership & Architecture",
    context: "Private-sector Software Engineering",
    summary:
      "Progressed into system architecture and development leadership, coordinating three teams and directly managing their tech leads. Worked with stakeholders from discovery through delivery and contributed to hiring, mentoring, planning, estimates, and scope negotiation, while remaining hands-on on selected systems and integrations.",
    focus: "Architecture · Discovery · Team Leadership · Delivery",
  },
  {
    period: "Career start · 2017",
    title: "Full-stack Engineering",
    context: "Private-sector Software Engineering",
    summary:
      "Started working professionally in software engineering across frontend, backend, databases, APIs, and integrations. Grew from implementation work into broader responsibility for data models, legacy modernization, automation workflows, and the maintenance of business-critical software.",
    focus: "Frontend · Backend · Databases · APIs · Integrations",
  },
];
