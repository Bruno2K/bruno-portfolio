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
