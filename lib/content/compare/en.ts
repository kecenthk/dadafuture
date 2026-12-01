import type { CompareEntry } from "./zh";

export const compareCopy = {
  meta: {
    title: "Compare Go-to-Market Partners | Training, Consulting, Agency, Web, MCN",
    description:
      "Should a factory work with a training company, a consultancy, an agency, a web shop or an MCN? Six comparisons break down deliverables, involvement, accountability and pricing.",
  },
  hero: {
    title: "Compare your options",
    subtitle: "See the difference before choosing a partner",
    description:
      "There is no universally best partner, only the one that fits your current stage. Six comparisons lay out deliverables, involvement, accountability and pricing — including when we are not the right fit.",
  },
  listTitle: "Six common types of partner",
  listDesc: "Each comparison includes a one-line conclusion, a comparison table and fit criteria.",
  tableHead: "Dimension",
  fitUsTitle: "When DADAFUTURE fits better",
  fitThemTitle: "When the other option fits better",
  faqTitle: "FAQ",
  cta: {
    title: "Not sure which model fits? Start with a diagnosis",
    desc: "Tell us your product, stage and budget. We will tell you plainly whether training, an agency or hands-on incubation is right.",
  },
};

export const compareEntries: CompareEntry[] = [
  {
    slug: "vs-training",
    short: "Training companies: methods and mindset, you execute",
    title: "DADAFUTURE vs training companies: buy a course or buy results?",
    metaTitle: "DADAFUTURE vs training companies",
    metaDescription:
      "Training companies deliver methods; DADAFUTURE delivers execution and results. Build capability with training, or choose hands-on incubation for growth.",
    conclusion:
      "Training companies deliver methods and mindset; students execute afterwards. DADAFUTURE delivers diagnosis, plans, execution and acceptance. Build capability first, or choose incubation for growth.",
    intro: [
      "Training is not useless. It builds methodology and shared language quickly at low cost. The gap is between understanding and execution — team, budget, cadence and cost of trial and error.",
      "We also run training and salons, but courses are not our main business. Our core work is hands-on: category diagnosis, websites, content, media and conversion, delivered and accepted by stage.",
    ],
    usLabel: "DADAFUTURE",
    themLabel: "Training company",
    table: [
      { dimension: "Core deliverable", us: "Diagnosis, plan, execution, data and acceptance", them: "Courses, frameworks, case studies" },
      { dimension: "Involvement", us: "We work alongside your team and handle key actions", them: "Students execute on their own" },
      { dimension: "Accountability", us: "Stage goals and keyword-based acceptance", them: "Usually no commitment to business results" },
      { dimension: "Best stage", us: "0→1 without growth, or 1→N without a hit product", them: "An existing team that needs systems and mindset" },
      { dimension: "Pricing", us: "Annual subscription, project-based, monthly incubation", them: "Per seat or per session" },
    ],
    fitUs: [
      "You have products and capacity but no export growth playbook",
      "You have taken courses but methods do not stick",
      "You want someone accountable for stage results, not just teaching",
    ],
    fitThem: [
      "You already have a mature export team and only need methodology",
      "Budget is tight and the first step is low-cost awareness",
      "The owner wants to lead the trial personally",
    ],
    faqs: [
      { q: "You also run training. Is that a conflict?", a: "No. Training solves understanding; incubation solves execution. We prefer to diagnose which one you lack first." },
      { q: "Can we execute ourselves after the course?", a: "Yes, if you have dedicated people, a stable budget and time to iterate. Most factories lack a full-time owner, which is why incubation exists." },
      { q: "Incubation costs more. Is it worth it?", a: "It depends on whether you buy a course or a result. If the goal is validated growth actions within 90 days, the cost per result is usually lower." },
    ],
  },
  {
    slug: "vs-consulting",
    short: "Consultancies: judgement and reports, execution stays with you",
    title: "DADAFUTURE vs consultancies: a report or a growth result?",
    metaTitle: "DADAFUTURE vs consultancies",
    metaDescription:
      "Consultancies deliver judgement and reports; DADAFUTURE delivers judgement, execution and results. Compare deliverables, involvement, data ownership and accountability.",
    conclusion:
      "Consultancies sell judgement and stop at the report. DADAFUTURE sells judgement plus execution with stage acceptance. Choose consulting for strategic alignment, incubation for growth.",
    intro: [
      "Consulting helps you invest in the right direction instead of guessing. But when the report is done, the hard part begins: who executes, how, for how long, and how success is measured.",
      "We keep judgement and execution in one team. The diagnosis feels like consulting, the delivery feels like an operating team, and acceptance is based on data.",
    ],
    usLabel: "DADAFUTURE",
    themLabel: "Consultancy",
    table: [
      { dimension: "Core deliverable", us: "Judgement + plan + execution + data", them: "Diagnostic and strategy reports" },
      { dimension: "Execution depth", us: "We handle key actions", them: "Client team executes recommendations" },
      { dimension: "Accountability", us: "Stage goals and acceptance written into the contract", them: "Responsible for advice quality, not results" },
      { dimension: "Data ownership", us: "Accounts, website and data belong to the factory", them: "Depends on the project" },
      { dimension: "Best stage", us: "Turning strategy into actions and results", them: "Needing an outside view and strategic alignment" },
    ],
    fitUs: [
      "The direction is roughly clear but nobody is running the actions",
      "You need external capability in websites, content and media",
      "You want stage results, not just a report",
    ],
    fitThem: [
      "Group-level strategy and organizational alignment",
      "A complete internal team that only lacks an outside view",
      "A long decision cycle that needs feasibility research first",
    ],
    faqs: [
      { q: "Do you deliver a report first?", a: "We start with a diagnosis and a clear judgement, but the diagnosis is not the endpoint. We turn it into a 90-day action list and adjust as we execute." },
      { q: "Can we work with a consultancy at the same time?", a: "Yes. Consulting owns strategy and organization; we own export execution. Clear boundaries avoid conflict." },
      { q: "How do we know it is not just theory?", a: "Look at stage deliverables and data: is the site live, is content published, are inquiries growing, are keywords qualified? All are verifiable." },
    ],
  },
  {
    slug: "vs-agency",
    short: "Agencies: they take over accounts, capability may not stay",
    title: "DADAFUTURE vs agencies: who keeps the account and the capability?",
    metaTitle: "DADAFUTURE vs agencies",
    metaDescription:
      "Agencies take over accounts; DADAFUTURE keeps accounts, content, data and capability inside the factory. Compare ownership, capability transfer, transparency and exit cost.",
    conclusion:
      "Agencies do it for you and keep the capability; DADAFUTURE does it with you and leaves accounts, content, data and methods in the factory. Choose an agency to save effort short term, incubation to build capability.",
    intro: [
      "Agencies solve the 'nobody to execute' problem and can move fast. The trade-off: accounts sit with them, the team does not learn, and growth stops when the contract stops.",
      "We split execution: what can be standardized we do, what needs the factory we do together, and we hand over SOPs, accounts and data at the end.",
    ],
    usLabel: "DADAFUTURE",
    themLabel: "Agency",
    table: [
      { dimension: "Account ownership", us: "Factory-owned, we operate", them: "Often under the agency or held on your behalf" },
      { dimension: "Capability transfer", us: "SOPs delivered, team learns", them: "Capability stays with the agency" },
      { dimension: "Data transparency", us: "Dashboards and data open to the factory", them: "Some data not shared" },
      { dimension: "Exit cost", us: "Transferable, can self-operate", them: "High switching cost" },
      { dimension: "Best stage", us: "Building a long-term brand and owned audience", them: "Short-term, standardized outsourcing" },
    ],
    fitUs: [
      "You want your team to take over eventually",
      "Account, data and content ownership matter",
      "You need playbooks and systems, not only execution",
    ],
    fitThem: [
      "No team at all and only short-term execution needed",
      "Single platform, single action, highly standardized",
      "Budget-first, accepting capability staying outside",
    ],
    faqs: [
      { q: "Are you an agency?", a: "Not exactly. We execute, but we prioritize handing methods and accounts back. When the engagement ends, your team should be able to run it." },
      { q: "Whose name is the ad account in?", a: "The factory's. Ad spend goes directly to platforms and we charge a service fee, so budget is transparent and auditable." },
      { q: "Can we start with pure execution?", a: "Yes, starting with a single module. We still share SOPs and training to avoid long-term dependency." },
    ],
  },
  {
    slug: "vs-website",
    short: "Web shops: they ship a website, not demand",
    title: "DADAFUTURE vs web shops: the site is live, then what?",
    metaTitle: "DADAFUTURE vs web shops",
    metaDescription:
      "Web shops deliver a website; DADAFUTURE delivers website plus SEO/GEO, content and conversion. Compare scope, on-page optimization, content, inquiry conversion and iteration.",
    conclusion:
      "A web shop delivers a website; DADAFUTURE delivers an acquisition system. The site is only the starting point — without content, optimization and conversion, going live brings no inquiries.",
    intro: [
      "A website is necessary, but it only answers 'do we have one'. Inquiries depend on positioning, content that covers the buying journey, on-page SEO/GEO and whether anyone follows up.",
      "Our website service includes marketing structure, on-page SEO/GEO, an AI knowledge base and inquiry forms, connected to media, content and conversion.",
    ],
    usLabel: "DADAFUTURE",
    themLabel: "Web shop",
    table: [
      { dimension: "Scope", us: "Website + SEO/GEO + content + conversion", them: "Design and development" },
      { dimension: "On-page optimization", us: "Structure, keywords, schema, speed", them: "Basic SEO or none" },
      { dimension: "Content operations", us: "Ongoing content and third-party distribution", them: "Usually excluded" },
      { dimension: "Inquiry conversion", us: "Forms, CRM, follow-up SOP", them: "Ends at form delivery" },
      { dimension: "Iteration", us: "Continuous optimization based on data", them: "Quoted separately on request" },
    ],
    fitUs: [
      "You want the site to generate inquiries continuously",
      "No in-house operations team, need one-stop delivery",
      "SEO/GEO and AI search visibility matter",
    ],
    fitThem: [
      "You have an operations team and only need design and development",
      "Budget is focused on visual and interaction design",
      "The site is for brand display, without a lead target",
    ],
    faqs: [
      { q: "Can we hire you only for the website?", a: "Yes, but we still deliver to marketing-site standards, including on-page SEO/GEO and inquiry structure — no template filler." },
      { q: "How soon will inquiries come?", a: "It depends on category and competition. Organic inquiries usually start in 1–3 months; paid media is faster but needs content and landing pages." },
      { q: "Who owns the source code?", a: "The factory. We deliver source code, admin access and deployment notes, with no lock-in." },
    ],
  },
  {
    slug: "vs-mcn",
    short: "MCNs: traffic and GMV, not brand assets",
    title: "DADAFUTURE vs MCNs: one viral night or a brand?",
    metaTitle: "DADAFUTURE vs MCNs",
    metaDescription:
      "MCNs sell traffic and single-session GMV; DADAFUTURE builds product-sales integration and category champions. Compare goals, revenue models, brand assets and fit.",
    conclusion:
      "MCNs sell traffic and single-session GMV; DADAFUTURE sells product-sales integration and long-term brand assets. Choose an MCN to clear stock, co-creation for a category champion.",
    intro: [
      "MCNs excel at organizing traffic and live commerce, useful for fast scaling, stock clearance and testing hit products. But when traffic stops, sales stop, and brand assets may not stay.",
      "We do hit-product co-creation: category opportunity, product selling points, content assets and channel mix — turning one viral session into repeatable brand capability.",
    ],
    usLabel: "DADAFUTURE",
    themLabel: "MCN / live commerce",
    table: [
      { dimension: "Core goal", us: "Product-sales integration and category champion", them: "Single-session GMV and traffic" },
      { dimension: "Revenue model", us: "Service fee + stage goals", them: "Slot fee + commission" },
      { dimension: "Brand assets", us: "Content, accounts and data belong to the factory", them: "Traffic and host resources sit with the MCN" },
      { dimension: "Content capability", us: "Category content and asset system", them: "Live execution and creator resources" },
      { dimension: "Best stage", us: "Building a long-term category brand", them: "Short-term scaling and stock clearance" },
    ],
    fitUs: [
      "You want to turn a hit product into a durable category brand",
      "Product selling points, content and channels need joint design",
      "Accounts and content assets must belong to you",
    ],
    fitThem: [
      "A mature product that only needs a short traffic push",
      "You need a creator matrix and live execution",
      "The goal is stock clearance or product testing",
    ],
    faqs: [
      { q: "Do you run livestreams?", a: "Yes, on Facebook and TikTok overseas and Douyin domestically. But we place live commerce inside product-sales integration rather than judging by one session's GMV." },
      { q: "Can we work with an MCN too?", a: "Yes. We handle category strategy, content and the website; the MCN brings creator traffic, provided account and data ownership is clear." },
      { q: "How is hit-product co-creation priced?", a: "Project-based. The L series ranges from a 50,000 CNY diagnosis to a 1M CNY annual partnership, depending on category and goals." },
    ],
  },
  {
    slug: "vs-platform",
    short: "Platform partners: one channel deep, off-platform on you",
    title: "DADAFUTURE vs platform partners: one channel or a portfolio?",
    metaTitle: "DADAFUTURE vs platform partners",
    metaDescription:
      "Platform partners go deep on one channel; DADAFUTURE combines nine platforms with an owned website. Compare coverage, data ownership, off-platform capture and strategy.",
    conclusion:
      "Platform partners go deep on one channel; DADAFUTURE combines channels with an owned website. Choose an official partner for single-channel scale, a portfolio approach for full-funnel growth.",
    intro: [
      "Official platform partners know their product best and often deliver better media efficiency within that channel. But factory exports rarely depend on one channel, and traffic needs a website and conversion system to land.",
      "We operate Meta, Google, TikTok, LinkedIn and more — nine platforms in total — with our own website and content assets, so growth does not hinge on a single platform.",
    ],
    usLabel: "DADAFUTURE",
    themLabel: "Platform partner",
    table: [
      { dimension: "Platform coverage", us: "Nine-platform mix, budget allocated by category", them: "Deep focus on one platform" },
      { dimension: "Off-platform capture", us: "Website + content + CRM", them: "Usually closes inside the platform" },
      { dimension: "Strategic view", us: "Category and full-funnel growth", them: "In-platform media efficiency" },
      { dimension: "Data ownership", us: "Accounts and data belong to the factory", them: "Depends on the partnership model" },
      { dimension: "Best stage", us: "Multi-channel testing and full-funnel growth", them: "Scaling a validated single channel" },
    ],
    fitUs: [
      "You do not want growth dependent on one platform",
      "You need a website to capture multi-channel traffic",
      "You want cross-channel ROI comparison",
    ],
    fitThem: [
      "One platform is already validated as the main battlefield",
      "You only need deep optimization inside that platform",
      "You already have an in-house website and content team",
    ],
    faqs: [
      { q: "Which platform are you an official partner of?", a: "We are not a single-platform agency. We operate across platforms; ad spend goes directly to each platform, accounts belong to the factory, and we charge a service fee." },
      { q: "Will multiple platforms dilute the budget?", a: "We start with small tests and concentrate spend on channels that perform, rather than splitting evenly." },
      { q: "Does this conflict with official partners?", a: "No. In-platform depth can stay with the official partner; we handle cross-channel strategy, the website and conversion capture." },
    ],
  },
];
