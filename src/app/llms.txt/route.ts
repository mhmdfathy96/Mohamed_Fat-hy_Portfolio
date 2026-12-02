import profile from "@/data/profile.json";
import packages from "@/data/packages.json";
import faqData from "@/data/faq.json";
import projectsData from "@/data/projects.json";
import { AGENTECH } from "@/lib/structuredData";

/*
 * /llms.txt — the plain-text summary AI assistants and AI search read
 * (llmstxt.org). Was a hand-maintained file in public/; the engagements, FAQ,
 * case studies and contact details are now built from the same JSON files the
 * pages render, so the two cannot drift. The prose sections stay hand-written
 * here and follow the same rule as the JSON-LD: factually exact, because an
 * LLM will quote it.
 *
 * Works under `output: "export"`: emitted as a static llms.txt at build.
 */
export const dynamic = "force-static";

const SITE = profile.siteUrl;

export function GET() {
  const projects = Object.values(projectsData.projects);
  const engagements = [packages.firstStep, ...packages.packages];

  const lines = [
    `# ${profile.name}`,
    "",
    "> Software engineer, 5+ years; since January 2026 Forward Deployed AI Engineer",
    "> and co-founder of Agentech, an Egyptian AI company. Builds AI assistants,",
    "> mobile apps, web platforms, and the backends behind them, end to end, with",
    "> one person accountable.",
    "> Based in Egypt (GMT+2/+3). Works with clients internationally.",
    `> Site: ${SITE} — Company: ${AGENTECH.url}`,
    "",
    `Also written: ${profile.alternateNames.filter((n) => n !== profile.name).join(", ")}.`,
    "",
    "## Pages",
    "",
    `- [Home](${SITE}/): the offer in plain language, packages, proof`,
    `- [Services](${SITE}/services): what each engagement includes, and the FAQ`,
    `- [Projects](${SITE}/projects): the ${projects.length} documented case studies`,
    `- [Technical highlights](${SITE}/highlights): specific engineering problems, with the fix and the measured result`,
    `- [About](${SITE}/about): background, how he works`,
    `- [Contact](${SITE}/contact): how to start a conversation`,
    "",
    "## What he does",
    "",
    "Plain description: builds apps and the systems that run them — the phone app,",
    "the website, and the server behind them, delivered by one person start to",
    "finish. He also builds AI assistants that talk to a business's customers and",
    "act for them: find a product, send its photo, take an order, and pass the chat",
    "to a person.",
    "",
    "The same work, in industry terms: generative-AI feature integration and",
    "RAG-based assistants, SaaS platform and MVP development, full-stack delivery,",
    "backend engineering, cross-platform mobile development, cloud deployment,",
    "performance and scaling work, and technical audits or legacy takeover.",
    "",
    "Current direction: AI-integrated SaaS. He has shipped production AI rather",
    "than demos — a multi-tenant RAG platform with database- and vector-level",
    "tenant isolation, citation-grounded answers and a tool-calling agent that",
    "takes orders and captures leads, plus client work: NovaMind, an AI mentor",
    "platform led from scoping to beta with AI cost per message cut by 44%, and AI",
    "features inside 3arabawy and GuruHub — and builds the surrounding",
    "product (mobile app, web app, backend, admin) himself, so an AI feature",
    "arrives inside a working product rather than as a prototype needing a team to",
    "finish it.",
    "",
    "Role, for recruiters: Forward Deployed AI Engineer and co-founder of Agentech",
    "(since January 2026). Runs client AI projects from the first meeting to",
    "production. Built Agentech Assistant's tool-calling AI agent: 13 tools that",
    "search a business's product catalogue (up to 3 search rounds per reply), send",
    "product photos, capture leads, place orders and hand the conversation to a",
    `human. Open to relocation. CV: ${profile.cv}`,
    "",
    "## Agentech",
    "",
    `${AGENTECH.name} (${AGENTECH.url}) is an AI company co-founded in January 2026 by`,
    `${AGENTECH.founders.map((f) => `${f.name} (${f.url})`).join(" and ")}.`,
    "Bigger projects run through it: the same way of working, with a team behind it.",
    "Its own product, Agentech Assistant, answers a business's customers, shows them",
    "products and takes their orders.",
    "",
    "## Engagements",
    "",
    ...engagements.map(
      (e) =>
        `- **${e.name}** (${e.duration}) — also called ${e.alsoCalled}. ${e.plain}`,
    ),
    "",
    "## How he prices",
    "",
    packages.pricing.body,
    "",
    ...packages.pricing.points.map((p) => `- ${p}`),
    "",
    "## Technical stack",
    "",
    "- AI: Spring AI, LLM integration, retrieval-augmented generation (RAG),",
    "  tool-calling AI agents, embeddings and semantic search, Qdrant vector",
    "  database, AI chatbots and agents grounded in a customer's own data,",
    "  multi-tenant AI SaaS",
    "- Backend: Spring Boot (Java), .NET (C#). JavaScript backend work has been",
    "  serverless Cloud Functions (Node.js) specifically, not standalone Node",
    "  services.",
    "- Data: PostgreSQL and SQL generally, NoSQL, Firebase, vector stores;",
    "  schema design and Row-Level Security",
    "- Web: Next.js, React, TypeScript",
    "- Mobile: Flutter, Dart — one codebase for iOS and Android; offline-capable",
    "- Practice: Clean Architecture, REST API design, staging/production",
    "  environments, observability",
    "",
    "## Delivery record",
    "",
    `15+ projects delivered across ${profile.markets.length} markets on four continents: ${profile.markets.join(", ")}.`,
    "",
    "Clients have returned for repeat engagements — more than one has hired him for",
    "a second project after the first shipped.",
    "",
    `The ${projects.length} products below are the documented case studies. The remainder are`,
    "MVPs that did not reach market, proofs of concept, and private commercial work",
    "under confidentiality; Mohamed will discuss any of them directly on a call.",
    "",
    ...projects.map(
      (p) =>
        `- [${p.name}](${SITE}/projects/${p.slug}) — ${p.type}${p.market === "Global" ? "" : ` (${p.market})`}. ${p.shortDescription}`,
    ),
    "",
    "## Questions clients ask",
    "",
    ...faqData.faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Working with him",
    "",
    "- Languages: English, Arabic",
    "- Timezone: GMT+2 / GMT+3 — full overlap with Europe, Middle East, most of",
    "  Asia; mornings with US East Coast",
    "- Cadence: weekly demo call, asynchronous written updates between; replies",
    "  within 24 hours on working days",
    "- Capacity: one to two projects at a time",
    "- Will sign a mutual NDA before scope discussions",
    "- Clients can stop between stages and keep everything delivered so far",
    "- Non-technical clients are explicitly welcome; explanations are given in",
    "  plain language",
    "",
    "## Not a fit when",
    "",
    "Scope changes weekly; a single fixed total price is required before any",
    "assessment; or the deciding factor is lowest cost.",
    "",
    "## Contact",
    "",
    `- Email: [${profile.email}](mailto:${profile.email})`,
    `- [LinkedIn](${profile.linkedin})`,
    `- [GitHub](${profile.github})`,
    `- [Upwork](${profile.upwork})`,
    `- [Agentech](${profile.agency})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
