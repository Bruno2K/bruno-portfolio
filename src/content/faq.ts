export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: "What kind of engineer are you?",
    answer:
      "A senior software engineer with a backend foundation. I work across business discovery, architecture, APIs, data, integrations, and delivery, with particular depth in correctness and reliability.",
  },
  {
    question: "What do you optimize for?",
    answer:
      "Correctness first, then maintainability and operability. I prefer explicit invariants, measurable evidence, and simple architectures that can evolve when real requirements justify more complexity.",
  },
  {
    question: "How do you approach distributed systems?",
    answer:
      "Skeptically. Queues, caches, event streams, and service boundaries are tools, not seniority badges. I add them when scale, isolation, latency, ownership, or failure recovery makes the trade-off worthwhile.",
  },
  {
    question: "How do you use AI in engineering?",
    answer:
      "As an implementation and review accelerator. Agents can write, investigate, test, and challenge ideas, but requirements, architecture, trade-offs, verification, and final acceptance remain human-owned.",
  },
  {
    question: "Which case study should I start with?",
    answer:
      "Choose Neon Arsenal for test evidence on concurrent transactions, duplicate payment webhooks, and failure recovery. Choose Team Scrapbook for real-time messaging and notification delivery. Choose Amber for governance, including document approvals and formal exceptions.",
  },
];
