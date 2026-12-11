export const neonConcurrency =
  "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/server/src/__tests__/checkout.concurrency.integration.test.ts";
export const neonPayment =
  "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/adr/0002-paypal-webhook-reliability.md";
export const neonCatalog =
  "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/performance/load-test-report-2026-09-10-catalog.md";
export const scrapbookRecovery =
  "https://github.com/Bruno2K/team-scrapbook/blob/835118ec477187d69455dc7546a81f5f116e84ae/backend/tests/integration/outbox.test.ts";
export const amberRevisions =
  "https://github.com/Bruno2K/monolito-amber/blob/cc19053e040c17f111773d4dbcd47c66ee5f01f2/api/test/integration/documents-revisions.integration.test.ts";

export type ProjectImage = {
  src: string;
  alt: string;
};

export type EvidenceLink = {
  label: string;
  href: string;
  description: string;
};

export type Project = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  stack: string;
  liveUrl?: string;
  liveLabel?: string;
  year: string;
  role: string;
  overview?: string;
  caseOpening?: {
    contribution: string;
    decision: string;
    outcome: string;
    proof: string;
    links: { label: string; href: string }[];
  };
  sections: { id?: string; heading: string; body: string }[];
  accent: "blue" | "ink" | "wash" | "line";
  cover?: ProjectImage;
  detail?: ProjectImage;
  architecture?: {
    heading: string;
    intro: string;
    nodes: { label: string; detail: string }[];
    note?: string;
  };
  criticalFlows?: {
    title: string;
    steps: string[];
    outcome: string;
  }[];
  evidence?: EvidenceLink[];
};

export const projects: Project[] = [
  {
    slug: "neon-arsenal-market",
    category: "Backend Systems · Marketplace",
    title: "Neon Arsenal Market",
    summary:
      "Two buyers can try to reserve the same unique listing, and a confirmed PayPal payment can arrive after its reservation expires.",
    stack: "TypeScript · Node.js · Express · PostgreSQL · Prisma · Docker · k6",
    liveUrl: "https://neon.brunoalgumacoisa.com/",
    liveLabel: "Open the storefront demo",
    year: "2026",
    role: "Backend architecture & implementation",
    caseOpening: {
      contribution:
        "I designed and implemented the backend, including checkout and payment recovery.",
      decision:
        "PostgreSQL decides who gets the reservation. Verified payment events and provider reconciliation feed the same local confirmation path.",
      outcome:
        "The reservation test shows one winner. Payment recovery can reconcile a missing webhook or record a refund obligation when captured funds cannot be fulfilled.",
      proof:
        "Public integration test, payment ADR, and load report. The catalog sustained 150 RPS during a 60-second hold in isolated GitHub Actions runs. The demo may have an empty catalog, and its capacity is unmeasured here.",
      links: [
        { label: "Reservation race test", href: neonConcurrency + "#L24-L78" },
        { label: "PayPal recovery decision", href: neonPayment },
        { label: "Catalog load report", href: neonCatalog },
      ],
    },
    architecture: {
      heading: "Current architecture",
      intro:
        "The current system is deliberately a modular monolith, not a microservice showcase. A Vite SPA runs on Vercel, an Express API runs as one Dockerized Render service, and PostgreSQL is the authoritative business state. PayPal, Resend, and an optional catalog importer sit outside the process.",
      nodes: [
        {
          label: "Vercel · Vite SPA",
          detail: "Static frontend and browser interaction. Not a security boundary.",
        },
        {
          label: "Render · Express API",
          detail:
            "Single Node.js deployable containing HTTP modules plus idempotent in-process jobs for expiry, payment reconciliation, ledger reconciliation, and outbox publication.",
        },
        {
          label: "Render · PostgreSQL",
          detail:
            "Source of truth for listings, orders, payments, users, seller ledger state, idempotency records, webhook events, and outbox events.",
        },
        {
          label: "External boundaries",
          detail:
            "PayPal for create/capture/GET/webhooks, Resend for transactional email, and optional cs2.sh catalog import.",
        },
      ],
      note: "Redis, Kafka, SQS, a separate worker service, ECS/Fargate, RDS, and an ALB are explicitly not presented as current architecture because they are not live in the repository's canonical deployment.",
    },
    criticalFlows: [
      {
        title: "Concurrent purchase of one unique listing",
        steps: [
          "Two buyers submit POST /orders for the same listing.",
          "Each request attempts a conditional ACTIVE → RESERVED update inside PostgreSQL.",
          "Only one update can affect the row; the losing request observes a reservation conflict.",
          "The winning transaction persists the order, items, idempotency record, and reservation atomically.",
        ],
        outcome:
          "The invariant lives in PostgreSQL, so the same protocol remains valid if multiple API replicas race for the item.",
      },
      {
        title: "Payment succeeds but delivery path is unreliable",
        steps: [
          "PayPal is treated as an external ledger, never as a trusted client-side paid flag.",
          "Webhook events are signature-verified and deduplicated by provider + external event id.",
          "A lost webhook is recovered by periodic PayPal GET reconciliation using the same confirmPayment path.",
          "If money is captured but fulfillment cannot complete, the system records a durable refund obligation instead of silently diverging.",
        ],
        outcome:
          "Retries, duplicate delivery, and partial failure converge on persisted state rather than hidden in-memory assumptions.",
      },
      {
        title: "Durable side effects without pretending there is a queue",
        steps: [
          "Business state and OutboxEvent are committed in PostgreSQL.",
          "An in-process job claims outbox rows using database coordination.",
          "Publication is retriable and idempotent against durable records.",
          "A separate broker is deferred until measured backlog, ordering, replay, or throughput needs justify one.",
        ],
        outcome:
          "The design keeps failure recovery explicit without adding distributed infrastructure solely for appearance.",
      },
    ],
    sections: [
      {
        heading: "Correctness under concurrency",
        body: "Unique listings are reserved through PostgreSQL transactions and conditional state transitions so concurrent buyers cannot both acquire the same item. Order creation is customer-scoped and idempotent, with the key, canonical request hash, order, and reservation effects converging in the database.",
      },
      {
        heading: "Failure-aware money flows",
        body: "PayPal is treated as an unreliable external boundary. Capture, webhook processing, reconciliation, and compensation are designed around retries and partial failure. When money is captured but fulfillment can no longer complete, the system creates a durable refund obligation; seller financial history remains append-only through compensating entries.",
      },
      {
        heading: "Operational design",
        body: "The API exposes health and readiness probes, structured logs, request IDs, optional OpenTelemetry, runbooks, explicit shutdown behavior, reconciliation jobs, and database-backed invariants. Operational behavior is documented alongside application behavior rather than treated as deployment trivia.",
      },
      {
        heading: "Performance evidence, not marketing",
        body: "The repository separates query-plan evidence from load-test evidence. PostgreSQL hot paths are measured with EXPLAIN ANALYZE and service timing, while k6 capacity runs use isolated disposable environments and record offered load, achieved RPS, latency, failures, dropped iterations, resource usage, and domain invariants. Controlled CI results are explicitly not presented as Render or production capacity.",
      },
    ],
    evidence: [
      {
        label: "Concurrent checkout",
        href: neonConcurrency,
        description:
          "Eight concurrent order attempts for a single listing; exactly one reservation succeeds.",
      },
      {
        label: "Duplicate PayPal webhooks",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/server/src/__tests__/paypal.webhook.integration.test.ts",
        description:
          "Concurrent duplicate capture events produce one sale. The suite also covers events arriving out of order.",
      },
      {
        label: "Transactional outbox recovery",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/server/src/__tests__/outbox.integration.test.ts",
        description:
          "The suite checks atomic writes, recovery after a worker crash, and bounded retries.",
      },
      {
        label: "C4 architecture",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/architecture/c4.md",
        description:
          "Canonical deployables, API components, external boundaries, and what is explicitly not live.",
      },
      {
        label: "Sequence diagrams",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/architecture/sequences.md",
        description:
          "Checkout, concurrent reservation, webhook verification, and reconciliation flows matched to current code.",
      },
      {
        label: "Failure modes",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/architecture/failure-modes.md",
        description: "Documented failure scenarios and recovery behavior.",
      },
      {
        label: "Domain invariants",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/domain/invariants.md",
        description:
          "The invariants the implementation is expected to preserve under retries, concurrency, and partial failure.",
      },
      {
        label: "Payment reliability ADR",
        href: neonPayment,
        description: "Webhook trust boundary, duplication, and recovery choices.",
      },
      {
        label: "Order idempotency ADR",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/adr/0003-order-creation-idempotency.md",
        description: "Customer-scoped idempotency and request convergence strategy.",
      },
      {
        label: "Transactional outbox ADR",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/adr/0012-transactional-outbox.md",
        description:
          "Durable side-effect coordination without claiming a broker that does not exist.",
      },
      {
        label: "Observability",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/observability.md",
        description:
          "Logging, request correlation, metrics, tracing, and operational signals.",
      },
      {
        label: "Operations runbook",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/operations/runbook.md",
        description: "Recovery and operational procedures for the deployed system.",
      },
      {
        label: "Performance evidence",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/performance.md",
        description:
          "Measured PostgreSQL query plans, service timings, bottlenecks, and scaling triggers.",
      },
      {
        label: "Load-testing procedure",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/performance/load-testing.md",
        description:
          "Reproducible k6 methodology, evidence requirements, and claim boundaries.",
      },
      {
        label: "Controlled CI load workflow",
        href: "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/.github/workflows/load-test-catalog-claim.yml",
        description:
          "Inspectable workflow for repeatable isolated catalog-capacity evidence.",
      },
    ],
    accent: "blue",
    cover: {
      src: "/images/portfolio/neon-arsenal-market.png",
      alt: "Neon Arsenal market grid of unique Counter-Strike 2 listings with prices in Brazilian reais.",
    },
    detail: {
      src: "/images/portfolio/neon-arsenal-checkout.png",
      alt: "Neon Arsenal checkout with five unique CS2 items in the cart and a payment summary before PayPal capture.",
    },
  },
  {
    slug: "team-scrapbook",
    category: "Real-time Systems · Social Platform",
    title: "Team Scrapbook",
    summary:
      "Team Scrapbook needed to keep chat notifications recoverable when someone lost their live connection or a worker stopped mid-job.",
    stack: "TypeScript · React · Express · Prisma · Socket.io · PostgreSQL",
    liveUrl: "https://scrapbook.brunoalgumacoisa.com/",
    liveLabel: "Open app (login required)",
    year: "2026",
    role: "Full-stack architecture & implementation",
    caseOpening: {
      contribution:
        "I designed and built the React client and the backend for this social app.",
      decision:
        "I committed the message and its outbox event in one PostgreSQL transaction. Socket.io still delivers live events on a best-effort basis.",
      outcome:
        "After a worker crash, another worker can take over when the lease expires. Replaying the event keeps one stored notification per message and recipient.",
      proof:
        "Public PostgreSQL integration tests exercise recovery and duplicate processing. The live app requires login.",
      links: [
        {
          label: "Outbox recovery and deduplication tests",
          href: scrapbookRecovery + "#L87-L132",
        },
      ],
    },
    architecture: {
      heading: "HTTP and real-time boundaries",
      intro:
        "A React client uses an Express API for request/response workflows and Socket.io for live messaging. Both paths converge on backend identity and messaging modules, with Prisma and PostgreSQL holding users, conversations, messages, notifications, and community state.",
      nodes: [
        {
          label: "React client",
          detail:
            "Uses HTTP APIs for product workflows and a Socket.io client for messages, typing signals, and connection-driven updates.",
        },
        {
          label: "Express API",
          detail:
            "Owns REST endpoints, authentication, validation, integrations, and the request/response side of the product.",
        },
        {
          label: "Socket.io gateway",
          detail:
            "Authenticates the handshake, authorizes conversation access, validates events, applies message rate limits, persists messages, and emits to user-scoped rooms.",
        },
        {
          label: "Prisma · PostgreSQL",
          detail:
            "Persists identity, refresh sessions, social relationships, conversations, messages, notifications, feeds, and community membership.",
        },
      ],
      note: "The outbox recovery tests below show how the worker resumes after a crash and avoids storing duplicate notifications.",
    },
    criticalFlows: [
      {
        title: "Recover a notification after a worker crash",
        steps: [
          "PostgreSQL commits the chat message and its outbox event together. If the transaction fails, neither record is saved.",
          "A worker claims the event and stops before finishing. Another worker can reclaim it after the lease expires. Retries have a fixed limit.",
          "If processing runs again after the notification was saved, the recipient and message ID form the key that prevents a second notification.",
        ],
        outcome:
          "The stored notification is available to read later. The live Socket.io event is ephemeral and the outbox does not resend it.",
      },
      {
        title: "Authenticated real-time message delivery",
        steps: [
          "The Socket.io handshake resolves an access token and rejects unauthenticated or AI-managed actors.",
          "The connection joins a user-scoped room instead of trusting a client-provided recipient channel.",
          "Each message is rate-limited, validated against a schema, and checked against conversation membership.",
          "The backend persists the message before emitting its serialized representation to participants.",
        ],
        outcome:
          "Authentication, authorization, validation, persistence, and delivery remain explicit stages rather than one trusted client event.",
      },
      {
        title: "Authorized transient signals",
        steps: [
          "A typing event must include a conversation identifier.",
          "The backend verifies that the actor may send or signal in that conversation.",
          "Only the other participant's user-scoped room receives the typing signal.",
          "Disconnects update presence state and emit an observability event without blocking socket cleanup.",
        ],
        outcome:
          "Even non-persisted real-time signals cross an authorization boundary, while disconnect handling remains failure-tolerant.",
      },
    ],
    sections: [
      {
        heading: "Business problem and product boundary",
        body: "The product brings profiles, feeds, communities, friendships, scraps, and conversations into one social system. HTTP endpoints handle durable workflows, while Socket.io is reserved for communication that benefits from a live connection rather than replacing the application API with an undifferentiated event layer.",
      },
      {
        heading: "Browser sessions across HTTP and Socket.io",
        body: "The browser keeps its short-lived access JWT in memory and uses it for HTTP requests and the Socket.io handshake. An HttpOnly refresh cookie backs a revocable PostgreSQL session. Login starts the socket, renewal updates its credentials for the next handshake, and logout disconnects it.",
      },
    ],
    evidence: [
      {
        label: "Outbox recovery tests",
        href: scrapbookRecovery,
        description:
          "The PostgreSQL suite exercises crash recovery, retry limits, and deduplication of stored notifications when an event is processed twice.",
      },
      {
        label: "Socket.io gateway",
        href: "https://github.com/Bruno2K/team-scrapbook/blob/835118ec477187d69455dc7546a81f5f116e84ae/backend/src/socket.ts",
        description:
          "See handshake authentication, user-scoped rooms, and the checks that run before a message is persisted and emitted.",
      },
      {
        label: "Socket lifecycle test",
        href: "https://github.com/Bruno2K/team-scrapbook/blob/835118ec477187d69455dc7546a81f5f116e84ae/src/test/chat-socket.test.tsx",
        description:
          "A mocked Socket.io client verifies connection on login, credential updates on renewal, reconnection, and disconnect on logout.",
      },
      {
        label: "Session integration tests",
        href: "https://github.com/Bruno2K/team-scrapbook/blob/835118ec477187d69455dc7546a81f5f116e84ae/backend/tests/integration/sessionLifecycle.test.ts",
        description:
          "The PostgreSQL suite checks refresh-cookie handling, revoked and expired sessions, and the separation between refresh cookies and product credentials.",
      },
      {
        label: "Transactional outbox design",
        href: "https://github.com/Bruno2K/team-scrapbook/blob/835118ec477187d69455dc7546a81f5f116e84ae/docs/architecture/transactional-outbox.md",
        description:
          "See how the transaction, worker, and notification consumer fit together and what delivery guarantees they provide.",
      },
      {
        label: "Local test setup",
        href: "https://github.com/Bruno2K/team-scrapbook/blob/835118ec477187d69455dc7546a81f5f116e84ae/README.md#-testes",
        description:
          "Commands for running frontend tests and preparing a disposable PostgreSQL instance for backend integration tests.",
      },
    ],
    accent: "ink",
  },
  {
    slug: "amber",
    category: "BIM coordination",
    title: "Amber",
    summary:
      "BIM teams need to know which drawing revision they can work from and whether the next stage has been released.",
    stack: "NestJS · Prisma · PostgreSQL · Next.js",
    liveUrl: "https://github.com/Bruno2K/monolito-amber",
    liveLabel: "View repository",
    year: "2026",
    role: "Software engineering · Documents and revisions",
    caseOpening: {
      contribution: "I worked on Amber’s document and revision workflows.",
      decision:
        "The product separates publishing a revision, approving it, and marking it current. Stage release follows its own governance rules.",
      outcome:
        "The revision tests show that publishers cannot approve their own revisions and access stays within organization and project boundaries.",
      proof:
        "Public integration tests cover approval and isolation. The stage-release example below uses a fictional project. The published release-candidate checks were local.",
      links: [{ label: "Approval and isolation tests", href: amberRevisions }],
    },
    sections: [
      {
        heading: "Publish a drawing for review",
        body: "Take a fictional project where a coordinator uploads a revised floor plan. Amber gives the drawing a stable document ID across versions and lets the coordinator publish the new revision once the file passes scanning and naming checks. The team can now review that specific revision.",
      },
      {
        heading: "Approve the revision and choose the current drawing",
        body: "An authorized reviewer other than the publisher approves the revision. Making it current is a separate, version-checked action, so a stale request cannot replace the drawing the team should use. Document access is checked against the active organization and the permissions for that project.",
      },
      {
        heading: "Release the stage while approval is pending",
        body: "A ready stage still needs an explicit release. Suppose this stage requires the new revision’s approval and the review is still open. Each unmet mandatory requirement needs its own active, approved exception before someone with release permission can explicitly release the stage. The requester is ineligible to approve their own exception or release the stage using it. Amber records the decision as RELEASED_WITH_EXCEPTION, links the exceptions used, and leaves the drawing’s approval requirement unmet.",
      },
      {
        heading: "Keep the release decision on record",
        body: "Waiting for every approval can delay work that could go ahead. A recorded exception lets the team proceed with the pending approval still visible. If an unmet requirement loses its exception coverage through revocation or expiry, reevaluation can block the stage again while preserving the original release record. The public evidence covers integration tests and a release candidate documented in a local environment.",
      },
    ],
    evidence: [
      {
        label: "Document revision tests",
        href: amberRevisions,
        description:
          "Covers a stable document ID, publish checks, separate approval and current revision selection, and access across organization and project boundaries.",
      },
      {
        label: "Organization isolation tests",
        href: "https://github.com/Bruno2K/monolito-amber/blob/cc19053e040c17f111773d4dbcd47c66ee5f01f2/api/test/integration/f04-tenant-isolation.integration.test.ts",
        description:
          "Exercises cross-organization access denials, including forged organization switches and attempts to manage another organization’s members.",
      },
      {
        label: "Stage release decision record",
        href: "https://github.com/Bruno2K/monolito-amber/blob/cc19053e040c17f111773d4dbcd47c66ee5f01f2/docs/architecture/decisions/ADR-017-governance-gates-formal-exceptions.md",
        description:
          "Defines explicit release, requirement-specific exceptions, separation of duties, and the release history.",
      },
      {
        label: "Stage release and exception tests",
        href: "https://github.com/Bruno2K/monolito-amber/blob/cc19053e040c17f111773d4dbcd47c66ee5f01f2/api/test/integration/governance-gates-exceptions.integration.test.ts",
        description:
          "Checks that the requirement stays unmet after release, the decision records the exception used, and revocation preserves the historical record.",
      },
    ],
    accent: "wash",
  },
  {
    slug: "precursor",
    category: "Backend · Messaging reliability",
    title: "Precursor",
    summary:
      "A WhatsApp send can fall out of sync when the conversation history and the queued send are written independently or retried with different content.",
    stack: "Messaging backend · Background processing",
    year: "2026",
    role: "Backend engineering · Messaging reliability",
    caseOpening: {
      contribution:
        "I worked on backend consistency between the conversation history and the send queue.",
      decision:
        "Write both records in one transaction and preserve the first accepted payload on retries.",
      outcome:
        "Internal branch checks covered conflicting retries, rollback if the history write fails, and independent background steps continuing after a failure.",
      proof:
        "Internal verification is private. The example below uses fictional data. The checks covered branch behavior, with deployment and end-to-end WhatsApp delivery outside their scope.",
      links: [
        { label: "Read the synthetic reproduction", href: "#synthetic-reproduction" },
      ],
    },
    sections: [
      {
        id: "synthetic-reproduction",
        heading: "Synthetic reproduction: a conflicting retry",
        body: "An agent submits a fictional PDF with the caption “Schedule for Thursday.” A retry of the same send arrives with “Schedule for Friday.” Expected result: one history entry and one queued send, both with “Schedule for Thursday.” If writing the history fails on the first attempt, neither record is committed.",
      },
      {
        heading: "Write the history and queued send together",
        body: "The history entry and the queued send are written in one transaction. If the history write fails, both writes roll back. This keeps a failed attempt from leaving work queued without a corresponding conversation entry.",
      },
      {
        heading: "Let independent background steps continue",
        body: "If a background step fails, other steps that can run independently keep going. Internal checks on the private branch covered this behavior alongside caption preservation, conflicting retries, and rollback.",
      },
      {
        heading: "Proposed architecture: separate channel delivery from support history",
        body: "The proposed boundary gives WhatsApp-specific behavior to the messaging layer and keeps conversation history in the support backend. That would let the team change channel integrations without redefining how support records its conversations. The internal branch checks above cover local records and processing. Verifying this proposed service boundary would require deployment evidence.",
      },
    ],
    accent: "wash",
  },
  {
    slug: "pokedex-98-agent",
    category: "AI Product · Interactive Web",
    title: "Pokédex 98 Agent",
    summary:
      "A Windows 98-inspired interactive Pokédex combining a desktop-like UI, typed Pokémon data, and a Gemini-powered Professor Oak assistant.",
    stack: "Next.js 16 · React 19 · TypeScript · Gemini · PokeAPI",
    liveUrl: "https://github.com/Bruno2K/pokedex-98-agent",
    year: "2026",
    role: "Product engineering & AI integration",
    overview:
      "Pokédex 98 Agent is an experiment in making AI feel like part of a product rather than a chat box bolted onto a page. The application recreates a Windows 98-like desktop, exposes the original 151 Pokémon through typed data flows, and places a character-driven AI assistant inside that interaction model.",
    sections: [
      {
        heading: "Interface as a system",
        body: "The desktop coordinates draggable, resizable, minimizable windows, taskbar state, context menus, sounds, and small applications. Reusable hooks isolate window movement and resizing instead of embedding interaction logic into every surface.",
      },
      {
        heading: "Typed data and rendering strategy",
        body: "PokeAPI responses are normalized into typed application models. Next.js App Router is used with static generation for the 151 Pokémon detail routes, while cached external data and on-demand windows keep the experience responsive.",
      },
      {
        heading: "AI as product behavior",
        body: "Gemini powers the Professor Oak conversation and a simulated browser through server-side API routes. Conversation history and character context are treated as application state, making the model one component of the product experience rather than the product itself.",
      },
    ],
    accent: "wash",
    cover: {
      src: "/images/portfolio/pokedex-98-agent.png",
      alt: "Pokédex 98 Agent Windows 98-style desktop with Professor Oak chat, Pac-Man, a calendar, and a Pokémon battle window.",
    },
  },
];

const caseStudySlugs = ["neon-arsenal-market", "team-scrapbook", "amber", "precursor"];

export function getCaseStudies<T extends { slug: string }>(
  localizedProjects: readonly T[],
): T[] {
  return caseStudySlugs
    .map((slug) => localizedProjects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);
}

export const featuredProjects = getCaseStudies(projects).slice(0, 2);

export function getProjectMedia(project: Project): ProjectImage | undefined {
  return project.detail ?? project.cover;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject<T extends { slug: string }>(
  slug: string,
  localizedProjects: readonly T[],
): T | undefined {
  const caseStudies = getCaseStudies(localizedProjects);
  const index = caseStudies.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return undefined;
  }
  return caseStudies[(index + 1) % caseStudies.length];
}
