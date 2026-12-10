import type { Locale } from "../i18n/config.ts";

export type ExperiencePhase = {
  period: string;
  title: string;
  summary: string;
  cases: readonly string[];
};

const phases = [
  {
    period: "2024–Present",
    cases: ["manufacturing-operations"],
    en: {
      title: "Hands-on engineering",
      summary:
        "I resumed hands-on engineering in 2024. I implement and maintain business systems, including APIs, relational data models, and the dashboard for manufacturing workflows that connect product engineering, costing, and production orders.",
    },
    "pt-br": {
      title: "Implementação e manutenção de sistemas",
      summary:
        "Voltei à implementação direta em 2024. Implemento e mantenho sistemas de negócio, incluindo APIs, modelos de dados relacionais e o painel de fluxos industriais que ligam engenharia de produto, custos e ordens de produção.",
    },
  },
  {
    period: "2022–2023",
    cases: ["legal-document-ai", "realtime-operations", "mvp-scope-leadership"],
    en: {
      title: "Multi-team leadership and architecture",
      summary:
        "At the peak of this phase I coordinated three engineering teams through their tech leads, whom I managed directly. I set architectural direction and coordinated delivery with those leads. For the legal document pipeline, I defined and reviewed the technical direction with the lead, and the team implemented and operated it.",
    },
    "pt-br": {
      title: "Liderança de múltiplas equipes e arquitetura",
      summary:
        "No auge dessa fase, coordenei três equipes de engenharia por meio dos tech leads, que se reportavam diretamente a mim. Defini diretrizes de arquitetura e coordenei as entregas com essas lideranças. No pipeline de documentos jurídicos, defini e revisei a direção técnica com o tech lead, e a equipe implementou e operou a solução.",
    },
  },
  {
    period: "2019–2021",
    cases: ["feedback-automation"],
    en: {
      title: "Transition into engineering management",
      summary:
        "In 2019, after rebuilding the messaging router, I was promoted from development into management, initially leading a small team. Around that transition I also designed and implemented the Python survey workflow, from file intake and dispatch through follow-up and reporting.",
    },
    "pt-br": {
      title: "Transição para a gestão de engenharia",
      summary:
        "Em 2019, depois de reconstruir o roteador de mensageria, fui promovido do desenvolvimento à gestão, liderando inicialmente uma equipe pequena. Durante essa transição, também projetei e implementei em Python o fluxo de pesquisas, da entrada de arquivos e do envio ao acompanhamento e aos relatórios.",
    },
  },
  {
    period: "2017–2019",
    cases: ["messaging-platform"],
    en: {
      title: "Frontend, backend, and full-stack development",
      summary:
        "Started in frontend development in 2017 and moved into backend work that same year on survey and messaging systems. By 2018 I was implementing product features across the stack. I took primary engineering responsibility for the omnichannel rebuild, including its routing and reporting architecture.",
    },
    "pt-br": {
      title: "Desenvolvimento frontend, backend e full-stack",
      summary:
        "Comecei no frontend em 2017 e passei a atuar também no backend no mesmo ano, em sistemas de pesquisa e mensageria. Em 2018, já implementava funcionalidades de produto em toda a stack. Assumi a responsabilidade técnica principal pela reconstrução da plataforma omnichannel, incluindo a arquitetura de roteamento e relatórios.",
    },
  },
] as const;

export function getExperience(locale: Locale): ExperiencePhase[] {
  return phases.map(({ period, cases, ...copy }) => ({
    period: locale === "pt-br" && period === "2024–Present" ? "2024–Atual" : period,
    cases,
    ...copy[locale],
  }));
}
