import { about } from "../../content/about.ts";
import { getExperience } from "../../content/experience.ts";
import { faq } from "../../content/faq.ts";
import { projects } from "../../content/projects.ts";
import { sideProjects } from "../../content/side-projects.ts";
import { footerNav, nav, site } from "../../content/site.ts";
import { stack } from "../../content/stack.ts";

export const en = {
  site,
  nav,
  footerNav,
  about,
  experience: getExperience("en"),
  faq,
  projects,
  sideProjects,
  stack,
  ui: {
    skipLink: "Skip to content",
    header: {
      primaryNavigation: "Primary navigation",
      mobileNavigation: "Mobile navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      contact: "Contact",
      languageSelector: "Language selector",
      english: "EN",
      portuguese: "PT",
      switchToEnglish: "Switch to English",
      switchToPortuguese: "Mudar para português",
    },
    footer: {
      navigation: "Navigation",
      contact: "Contact",
      email: "Email",
      copyright: "© 2026 Bruno Ferreira. All rights reserved.",
    },
    resumeLink: "Résumé (PDF, English)",
    home: {
      heroPrimary: "View selected work",
      selectedWorkTitle: "Selected work",
      viewAllCaseStudies: "View all professional cases",
      viewAllProjects: "View all personal projects",
      selectedCases: {
        messaging: {
          title: "Omnichannel Messaging Platform",
          context: "Professional work · Production system",
          challenge:
            "A tightly coupled support platform needed clearer routing and a data model that could support operational reporting.",
          contribution:
            "I led the hands-on rebuild with support from a junior engineer. I restructured the Node.js backend, rewrote the router in Python, and chose MariaDB.",
          outcome:
            "Support operators and administrators used a dashboard for queues, service levels, abandonment, and handling time.",
        },
        neon: {
          title: "Neon Arsenal Market",
          context: "Personal project · Controlled tests",
          challenge:
            "Two buyers could race for one listing, and payment webhooks could arrive more than once.",
          contribution:
            "I implemented PostgreSQL transactions, idempotent order and webhook handling, and a transactional outbox.",
          outcome:
            "Integration tests show that only one buyer can reserve a listing, duplicate webhooks have no duplicate effect, and queued events survive a failed publish attempt.",
        },
      },
      viewCareer: "View career timeline",
      stackTitle: "Backend toolkit",
      evidenceTitle: "Engineering evidence and FAQ",
      allSideProjects: "Browse experiments and evidence",
      contactTitle: "Get in touch",
    },
    projectCard: {
      readStoryPrefix: "Read the story of",
      explore: "Explore Project",
      readStory: "Read the Story",
    },
    contact: {
      metadataTitle: "Contact",
      metadataDescription:
        "Contact Bruno Ferreira about senior software engineering, backend architecture, reliable APIs, integrations, and system design.",
      eyebrow: "Contact",
      title: "Let’s talk about hard engineering problems.",
      intro:
        "Backend architecture, reliability, system design, AI-assisted development, or a role where those things matter — the best starting points are email, LinkedIn, and GitHub.",
      copyEmail: "Copy email address",
      emailCopied: "Email address copied.",
      copyEmailFallback: "Select and copy the address to use it in webmail.",
      form: {
        help: "This form opens a pre-filled draft in your email app. You send it from there. To use webmail instead, copy the address above.",
        name: "Name",
        namePlaceholder: "Jane Smith",
        email: "Email",
        emailPlaceholder: "jane@studio.com",
        message: "Message",
        messagePlaceholder: "Tell me about the project.",
        submit: "Open Email Draft",
        errorBeforeEmail: "Your email app could not be opened. Email me directly at",
        subjectPrefix: "Portfolio contact from",
        bodyName: "Name",
        bodyEmail: "Email",
      },
    },
    experiencePage: {
      title: "Professional Experience",
      description:
        "My career timeline and case studies on backend engineering and technical leadership.",
      cases: "Professional case studies",
      chronology: "Career timeline",
      challenge: "Challenge",
      role: "My contribution",
      outcome: "Outcome",
      back: "Back to professional experience",
      overview: "At a glance",
      flow: "How the workflow changed",
      before: "Before",
      after: "After",
      historicalDecision: "Decision at the time",
      retrospective: "What I’d change",
      decisions: "Engineering decisions",
      failure: "Illustrative failure scenario",
      evidence: "Evidence and limitations",
      next: "Next case study",
    },
    projectsIndex: {
      metadataTitle: "Projects",
      metadataDescription:
        "Backend engineering case studies by Bruno Ferreira, with architecture decisions, reliability trade-offs, and inspectable evidence.",
      eyebrow: "Work",
      title: "Selected projects & case studies.",
      backHome: "Back to Home",
    },
    projectPage: {
      contribution: "My contribution",
      decision: "Decision",
      outcome: "Result",
      proof: "Evidence",
      details: "Read the technical dossier",
      fallbackTitle: "Project",
      role: "Role",
      year: "Year",
      criticalFlows: "Critical flows",
      evidence: "Engineering evidence",
      evidenceIntro:
        "These links point to the repository artifacts behind the architecture and reliability claims above.",
      exploreProject: "Explore Project",
      inspectSource: "Inspect Source",
      exploreArchitecture: "Explore Architecture",
      allProjects: "All projects",
      next: "Next",
    },
    sideProjectsIndex: {
      metadataTitle: "Engineering evidence",
      metadataDescription:
        "Architecture decisions, performance evidence, and implementation artifacts from Bruno Ferreira's software engineering work.",
      eyebrow: "Engineering evidence",
      title: "Claims backed by inspectable artifacts.",
      backHome: "Back to Home",
    },
    sideProjectPage: {
      fallbackTitle: "Engineering evidence",
      back: "Back to engineering evidence",
    },
    notFound: {
      eyebrow: "Oops",
      title: "The link may be broken.",
      description: "The page may have moved. Let’s get you back on track.",
      backHome: "Back to home",
    },
  },
  neonDossier: {
    evidenceGroups: [
      {
        title: "Integration tests",
        labels: [
          "Concurrent checkout",
          "Duplicate PayPal webhooks",
          "Transactional outbox recovery",
        ],
      },
      {
        title: "Architecture",
        labels: [
          "C4 architecture",
          "Sequence diagrams",
          "Failure modes",
          "Domain invariants",
        ],
      },
      {
        title: "Reliability",
        labels: [
          "Payment reliability ADR",
          "Order idempotency ADR",
          "Transactional outbox ADR",
        ],
      },
      { title: "Operations", labels: ["Observability", "Operations runbook"] },
      {
        title: "Performance",
        labels: [
          "Performance evidence",
          "Load-testing procedure",
          "Controlled CI load workflow",
        ],
      },
    ],
    reviewerProof: [
      {
        label: "Reviewer guide",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/portfolio/reviewer-guide.md",
        description:
          "A 5–15 minute path for hiring managers and Senior/Staff/Principal reviewers.",
      },
      {
        label: "Backend case study",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/portfolio/case-study.md",
        description:
          "The canonical problem, decisions, hardest failure modes, trade-offs, and final engineering result.",
      },
      {
        label: "Evidence index",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/portfolio/evidence-index.md",
        description:
          "A claim-to-proof map connecting invariants and decisions to implementation, tests, and operational evidence.",
      },
      {
        label: "Final Senior Backend audit",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/verification/final-senior-backend-audit-2026-09-14.md",
        description:
          "Adversarial review across 28 dimensions and 34 findings; all seven P0 findings were corrected and re-verified.",
      },
      {
        label: "Production & operational proof",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/verification/production-operational-proof-2026-09-15.md",
        description:
          "Bounded evidence for topology, probes, recovery, SLO targets, game days, runbooks, and explicit unknowns.",
      },
    ],
    guarantees: [
      "Two concurrent buyers cannot both acquire the same unique listing.",
      "Replaying the same valid order request does not create a second order.",
      "Duplicate verified PayPal webhook delivery converges to a no-op after the event is persisted.",
      "A lost payment webhook can be recovered through reconciliation against PayPal.",
      "Captured money that cannot be fulfilled becomes an explicit refund obligation instead of hidden state drift.",
      "Background side effects are coordinated through durable PostgreSQL records before a broker is justified.",
    ],
    decisions: [
      {
        title: "PostgreSQL owns the invariant",
        decision:
          "Keep unique-inventory correctness in conditional database state transitions.",
        why: "Process memory cannot safely coordinate competing buyers once more than one request or API replica is involved.",
      },
      {
        title: "Modular monolith before microservices",
        decision:
          "Keep one deployable API while domain boundaries remain explicit inside the codebase.",
        why: "The current product does not justify the operational cost of distributed ownership, networking, deployment, and recovery.",
      },
      {
        title: "Reconciliation over webhook trust",
        decision:
          "Treat webhooks as an unreliable signal, not the only path to payment truth.",
        why: "Delivery can be duplicated, delayed, or lost, so recovery must converge through persisted state and provider reconciliation.",
      },
      {
        title: "Durable outbox before a broker",
        decision:
          "Commit business state and outbox records together, then publish from an idempotent in-process job.",
        why: "A queue should arrive when measured backlog, replay, ordering, throughput, or independent-consumer requirements make it necessary.",
      },
    ],
    frozenLimits: [
      {
        title: "Confirmed-order cancellation policy",
        detail:
          "The customer cancellation/refund semantics for already-confirmed orders remain an explicit product decision rather than a hidden implementation gap.",
      },
      {
        title: "Deeper payment-link and capture recovery",
        detail:
          "Two legitimate recovery-depth improvements remain frozen because they do not create a duplicate economic effect in the current system.",
      },
      {
        title: "Standalone reservation abuse hardening",
        detail:
          "Authenticated standalone reserve can still create TTL-bounded inventory griefing; closing it requires an explicit product/API decision.",
      },
      {
        title: "Production evidence boundaries",
        detail:
          "Production OTLP reception, managed backup/restore, sustained production SLOs, HA, and multi-region capacity are not claimed because they were not proven.",
      },
    ],
    architecture: {
      eyebrow: "Architecture",
      title: "Deployment topology documented in the repository",
      description:
        "The repository documents a Vite SPA on Vercel, one Express API on Render, and PostgreSQL as the source of truth. The storefront demo is accessible separately. Its URL alone cannot confirm where each service is hosted.",
      maintenance:
        "The feature roadmap is complete, and the project is in maintenance mode.",
      client: "Client",
      browser: "Browser",
      staticFrontend: "Static frontend. Not a security boundary.",
      sourceOfTruth: "Source of truth",
      databaseDetail:
        "Orders, listings, payments, ledger, idempotency, webhook and outbox state.",
      externalBoundaries: "External boundaries",
      integrationsDetail:
        "Untrusted integrations around the authoritative database state.",
      limitation:
        "The catalog benchmark ran separately: k6, one API container, and PostgreSQL shared an isolated Docker network on a GitHub Actions runner. The report records the resource limits and the catalog-only rate-limit override.",
    },
    guaranteeSection: {
      eyebrow: "What the design guarantees",
      title: "Engineering outcomes, not feature claims.",
    },
    flows: {
      eyebrow: "Critical flows",
      title: "Where correctness is won or lost.",
      concurrency: {
        eyebrow: "01 · Concurrency",
        title: "Two buyers. One listing. One winner.",
        buyerA: "Buyer A",
        buyerB: "Buyer B",
        sameListing: "same listing",
        transition: "PostgreSQL conditional transition",
        winner: "Winner",
        winnerResult: "201 · order committed",
        loser: "Loser",
        loserResult: "409 · reservation conflict",
        outcome:
          "The invariant lives in PostgreSQL, so correctness does not depend on which API process receives the request.",
      },
      partialFailure: {
        eyebrow: "02 · Partial failure",
        title: "Money moved. Fulfillment did not.",
        captured: "PayPal capture COMPLETED",
        failure: "Local fulfillment path fails",
        persist: "Persist, do not hide",
        obligation: "Durable refund obligation",
        recovery: "Reconciliation / compensation",
        outcome:
          "Payment truth is recoverable even when delivery is duplicated, delayed, lost, or interrupted halfway through a workflow.",
      },
      durableEffects: "03 · Durable side effects",
    },
    decisionsSection: {
      eyebrow: "Key engineering decisions",
      title: "The important part is what was deliberately not added.",
      decision: "Decision",
      why: "Why",
    },
    scaling: {
      eyebrow: "Scaling path",
      title: "Scale from measured pressure, not from a technology checklist.",
      items: [
        {
          label: "Today",
          body: "One modular-monolith API, one PostgreSQL source of truth, and idempotent in-process jobs.",
        },
        {
          label: "Triggers",
          body: "Database saturation, connection pressure, shared rate-limit needs, sustained job lag, or an outbox backlog that requires independent scaling.",
        },
        {
          label: "Possible next steps",
          body: "Redis for demonstrated shared coordination, a separate worker for independent background throughput, and a broker only when replay, ordering, throughput, or multi-consumer requirements justify it.",
        },
      ],
    },
    unfinished: {
      eyebrow: "What was deliberately left unfinished",
      title: "Known limits are frozen, not disguised.",
      description:
        "The final audit separates credible future improvements from portfolio theater. These limits remain visible because closing them would require a real product, operational, or scale requirement.",
    },
    implementation: {
      eyebrow: "Implementation notes",
      title: "How the design is enforced in code and operations.",
    },
    reviewer: {
      eyebrow: "Reviewer proof",
      title: "Start with the high-signal artifacts.",
      description:
        "The project has a dedicated review path, a canonical case study, a claim-to-proof index, an adversarial Senior Backend audit, and a bounded operational-proof phase.",
      audit:
        "Final audit scope: 28 dimensions, 34 findings, seven P0 findings corrected and re-verified, unresolved P0 = 0. Remaining P1 limitations are documented and frozen rather than presented as completed work.",
    },
    evidence: {
      eyebrow: "Engineering evidence",
      title: "Inspect the implementation details.",
      description:
        "The reviewer path above is the fast route; these repository artifacts expose the deeper architecture, reliability, operations, and performance proof.",
    },
    finalNote:
      "This project is intentionally frozen. Further architecture work requires a measured problem, not a larger technology stack.",
  },
} as const;
