export type ProfessionalSystem = {
  title: string;
  domain: string;
  problem: string;
  role: string;
  approach: string;
  delivery: string;
  evidenceBoundary: string;
};

export const professionalSystems: ProfessionalSystem[] = [
  {
    title: "Manufacturing Operations Platform",
    domain: "Manufacturing operations",
    problem:
      "A domain-rich operation needed one system to coordinate production workflows, business rules, and data across connected modules.",
    role: "Implemented the application end to end across backend APIs, relational data models, and the operational web interface.",
    approach:
      "Modeled production flows and business rules in a relational core, exposed them through APIs, and connected the frontend across application modules.",
    delivery:
      "The implementation brought data, services, and operator-facing workflows together in one cohesive application.",
    evidenceBoundary:
      "Professional experience; client identity and implementation artifacts remain private.",
  },
];

export const professionalCaseIds = ["messaging-platform", "feedback-automation"] as const;

type ProfessionalCase = {
  title: string;
  summary: string;
  challenge: string;
  role: string;
  decision: string;
  outcome: string;
};

export const professionalCases = {
  "messaging-platform": {
    title: "Omnichannel Messaging Platform",
    summary:
      "Rebuilt a Node.js customer support platform that went on to serve multiple operations.",
    challenge:
      "The customer support platform was already in use, but the team had only part of the legacy codebase.",
    role: "I led the rebuild with support from a junior engineer.",
    decision:
      "I reworked the Node.js backend, separated routing from the core application, and chose a relational model so operations teams could query and report on queued, active, and closed conversations.",
    outcome: "The rebuilt platform went on to support multiple operations.",
  },
  "feedback-automation": {
    title: "Customer Satisfaction Survey Automation",
    summary:
      "Built a Python pipeline to automate survey processing and resume after failures.",
    challenge:
      "A customer operations team relied on manual steps to prepare and track satisfaction surveys.",
    role: "I designed and built the Python pipeline.",
    decision:
      "The pipeline ingested input files, stored processing state, scheduled follow-ups, and delivered results for analysis. If a step failed, it could resume without repeating sends it had already recorded.",
    outcome:
      "It replaced the semi-manual workflow and was reused across other operations.",
  },
} satisfies Record<(typeof professionalCaseIds)[number], ProfessionalCase>;
