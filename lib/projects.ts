// Single source of truth for every project shown on the portfolio.
// Scope (Maria's decision, 28 Nov 2026): only the demonstration projects in the Portfolio section of zcsmartdigital.com.
// RULE: every claim here must be checkable in the demo's source (github.com/mariazhazhabio-web/zcsmartdigital-demos)
// or on the live page. All demos are fictional businesses with sample data; nothing sends real messages.

export type Status = "live" | "completed" | "preview" | "development" | "prototype";

export const statusLabel: Record<Status, string> = {
  live: "Live demo",
  completed: "Completed",
  preview: "Private preview",
  development: "In development",
  prototype: "Prototype",
};

export type Shot = { src: string; alt: string; mobile?: boolean };
export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: Status;
  statusNote: string;
  role: string;
  year: string;
  stack: string[];
  /** Which job requirements this project proves (keys of `requirements` below). */
  proves: RequirementKey[];
  cover: Shot;
  shots: Shot[];
  links: Link[];
  codeNote?: string;
  objective: string;
  problem: string;
  architecture: { diagram: string; notes: string[] };
  features: string[];
  process: string[];
  challenges: { challenge: string; solution: string }[];
  results: string[];
};

export const requirements = {
  html: "HTML5, CSS3 & JavaScript",
  responsive: "Responsive design",
  forms: "Forms & validation",
  integration: "Connecting systems (website → CRM)",
  data: "Data dashboards & reporting",
  ai: "AI / machine learning features",
  uiux: "UI/UX",
  landing: "Landing pages & business sites",
  a11y: "Accessibility",
  perf: "Performance",
  git: "Git & GitHub",
} as const;
export type RequirementKey = keyof typeof requirements;

const SITE = "https://zcsmartdigital.com";
const REPO = "https://github.com/mariazhazhabio-web/zcsmartdigital-demos/tree/main/demos";
const STATIC_STACK = ["HTML5", "CSS3", "JavaScript (ES5+, no framework)", "localStorage", "Cloudflare Workers"];
const COMMON_RESULTS = [
  "Live on zcsmartdigital.com (checked 28 Nov 2026)",
  "No sideways scrolling at 320, 375 and 768 px; one <h1> and a <main> landmark (checked 28 Nov 2026)",
];

export const projects: Project[] = [
  {
    slug: "real-estate-listing",
    name: "Real Estate Listing Website",
    tagline: "Harbor & Home Realty: property search, listing pages, inquiry form and a built-in lead tracker",
    status: "live",
    statusNote: "Live demo for a fictional agency. Leads are saved only in the visitor's browser.",
    role: "Designer and developer",
    year: "2026",
    stack: STATIC_STACK,
    proves: ["html", "responsive", "forms", "uiux", "a11y", "landing", "perf", "git"],
    cover: { src: "/shots/re-grid.jpg", alt: "Harbor & Home Realty listing page with property cards and search filters" },
    shots: [
      { src: "/shots/re-detail.jpg", alt: "Property detail page for Eastwood Skyline 1-Bedroom with price, type, floor area and an inquiry button" },
      { src: "/shots/re-mobile.jpg", alt: "Listing page on a phone", mobile: true },
    ],
    links: [
      { label: "Live demo", href: `${SITE}/demos/real-estate-listing/` },
      { label: "Source code", href: `${REPO}/real-estate-listing` },
    ],
    objective: "Show a real-estate agency how buyers can search listings, open a property page and send an inquiry, with every inquiry landing in a simple lead tracker.",
    problem: "Small agencies often post listings on social media only. Inquiries arrive in scattered chats, and nobody can see which buyers were answered.",
    architecture: {
      diagram: `index.html
  ├─ js/data.js   listing data (6 sample properties)
  └─ js/app.js    hash router:
        #            → listing grid + filters
        #property-ID → property detail + inquiry form
        #tracker     → lead tracker (status per lead)
     leads saved in localStorage → shared with the Lead-to-CRM demo`,
      notes: [
        "A tiny hash-based router (location.hash + hashchange) gives each property its own shareable URL without a server or framework.",
        "Inquiry form validation runs in plain JavaScript with clear, per-field error messages.",
        "Leads are stored in the browser so the demo works for anyone without accounts.",
      ],
    },
    features: [
      "Listing grid with filters and an empty state when nothing matches",
      "Property detail pages with their own URLs (shareable, back-button friendly)",
      "Inquiry form with name, email and Philippine mobile validation",
      "Lead tracker with a live badge count and status per lead",
      "Focus moves to the page heading after navigation, for keyboard and screen-reader users",
    ],
    process: [
      "Defined the buyer journey (browse → detail → inquire) and the agent's view (tracker).",
      "Wrote the data model first, then the router, then each view.",
      "Tested on phone sizes down to 320 px and fixed a header that overflowed on the smallest screens.",
    ],
    challenges: [
      { challenge: "Giving each property its own URL without a backend or framework.", solution: "A small router that reads location.hash (#property-HHR-QC-101) and re-renders on hashchange." },
      { challenge: "On 320 px phones the brand name and menu pushed the page sideways.", solution: "Small-screen CSS that shrinks the header and, below 360 px, shows the logo only (the link's label still announces the full name)." },
    ],
    results: [...COMMON_RESULTS],
  },
  {
    slug: "lead-to-crm",
    name: "Lead-to-CRM Workflow",
    tagline: "A website inquiry becomes a CRM contact and deal, with an acknowledgment email and a team alert, step by step",
    status: "live",
    statusNote: "Live demo. Emails and alerts are simulated previews; nothing is sent.",
    role: "Designer and developer",
    year: "2026",
    stack: STATIC_STACK,
    proves: ["html", "integration", "forms", "uiux", "responsive", "git"],
    cover: { src: "/shots/crm-run.jpg", alt: "Lead-to-CRM workflow: inquiry form on the left, six completed workflow steps on the right" },
    shots: [{ src: "/shots/crm-mobile.jpg", alt: "Lead-to-CRM workflow on a phone", mobile: true }],
    links: [
      { label: "Live demo", href: `${SITE}/demos/lead-to-crm/` },
      { label: "Source code", href: `${REPO}/lead-to-crm` },
    ],
    objective: "Show business owners what happens automatically after a website visitor sends an inquiry: contact, deal, customer email and team alert.",
    problem: "Inquiries copied by hand into a CRM get lost, duplicated or answered late, and the same customer ends up as several contacts.",
    architecture: {
      diagram: `Inquiry (this form, the Real Estate demo or the AI chatbot)
   ▼ queued event
Workflow runner, one step at a time:
   1 Inquiry received
   2 Normalize email        "Andrea.Sample@Example.COM" → andrea.sample@example.com
   3 Match or create contact (de-duplicated by email)
   4 Create or update deal
   5 Acknowledgment email preview
   6 Internal alert preview
   ▼
Contacts · Deals · Activity log   (rebuilt from the event list)`,
      notes: [
        "The CRM state is derived from a list of events, so it can always be rebuilt and replayed.",
        "Three demos share one lead store: inquiries from the listing site and the chatbot appear here too.",
      ],
    },
    features: [
      "Inquiry form with a 'Use Sample Details' button (deliberately messy email to show normalization)",
      "Visible workflow run with each step's details and a 'Replay last run' button",
      "Contact matching by normalized email: repeat inquiries update the contact instead of duplicating it",
      "Deals table by stage and an activity log",
      "Email and team-alert previews, clearly labelled 'simulated, not sent'",
    ],
    process: [
      "Mapped the real-world workflow (form → CRM → email → alert) before writing code.",
      "Modelled the CRM as events plus a derive() function, then built the step-by-step runner and views on top.",
    ],
    challenges: [
      { challenge: "The same person typing their email differently created duplicate contacts.", solution: "Normalize (trim + lowercase) before matching, and show that step in the workflow so clients can see why it matters." },
      { challenge: "Keeping the CRM consistent when leads arrive from three different demos.", solution: "All demos append events to one store; the CRM view is recomputed from those events every time." },
    ],
    results: [...COMMON_RESULTS],
  },
  {
    slug: "ai-chatbot-lead-scoring",
    name: "AI Chatbot & Lead Scoring",
    tagline: "A real-estate chatbot with a machine-learning intent classifier and lead scorer, trained in the browser",
    status: "live",
    statusNote: "Live demo. Both models run in the visitor's browser; no external AI service is called.",
    role: "Designer and developer",
    year: "2026",
    stack: [...STATIC_STACK.slice(0, 3), "Naive Bayes (hand-written)", "Logistic regression (hand-written)"],
    proves: ["html", "ai", "integration", "uiux", "git"],
    cover: { src: "/shots/ai-chat.jpg", alt: "Chatbot answering a search for 2-bedroom condos in Taguig, with intent, extracted details and lead score shown beside it" },
    shots: [{ src: "/shots/ai-model-card.jpg", alt: "Model card showing training data and accuracy of the intent classifier and lead scorer" }],
    links: [
      { label: "Live demo", href: `${SITE}/demos/ai-lead-assistant/` },
      { label: "Source code", href: `${REPO}/ai-lead-assistant` },
    ],
    objective: "A website assistant that answers buyers' questions, recognizes what they want, rates how serious they are, and hands good leads to the CRM.",
    problem: "Agencies miss after-hours inquiries and can't tell which chats are serious buyers worth a call today.",
    architecture: {
      diagram: `message ─► IntentModel (multinomial Naive Bayes, words + word pairs)
        │      8 intents: greeting, search, price, financing,
        │      viewing, availability, talk to an agent, thanks
        ├─► extract(): location, bedrooms, type, budget, name, email, mobile
        ├─► LeadScorer (logistic regression, gradient descent)
        │      → score 0–100 → Hot / Warm / Cold
        └─► booked viewing → lead saved → appears in the Lead-to-CRM demo`,
      notes: [
        "Both models are written from scratch in JavaScript (ml.js) and trained when the page loads.",
        "An 'Under the hood' panel shows the detected intent, extracted details and why the score changed, after every message.",
        "A model card states the training data and accuracy honestly, including that the lead data is synthetic.",
      ],
    },
    features: [
      "Chat with suggestion chips and listing cards inside the conversation",
      "Intent detection with a confidence rule (≥ 35%, or 2× the runner-up) and a safe fallback",
      "Details extracted from free text (e.g. '2 bedroom condo in Taguig under 8 million')",
      "Lead score with an explanation of each signal's contribution",
      "Viewing bookings flow into the CRM demo with their score",
    ],
    process: [
      "Wrote the training phrases per intent, then the classifier, then measured it on phrases it hadn't seen.",
      "Trained the scorer on synthetic leads with a separate test set, and compared it with an always-guess baseline.",
      "Built the chat UI last, with the model's reasoning visible so users can trust it.",
    ],
    challenges: [
      { challenge: "Measuring accuracy honestly with a small training set.", solution: "Leave-one-out testing for the classifier and a held-out test set for the scorer, both shown on the page." },
      { challenge: "A wrong guess about what the user wants feels worse than no guess.", solution: "Only act on an intent when confidence passes a threshold; otherwise ask a clarifying question." },
    ],
    results: [
      "Intent classifier: 87 training phrases across 8 intents, 78% leave-one-out accuracy (from the live model card)",
      "Lead scorer: 70% accuracy on 60 held-out leads vs a 51% always-guess baseline (synthetic data, from the live model card)",
      ...COMMON_RESULTS,
    ],
  },
  {
    slug: "booking-app",
    name: "Booking App Interface",
    tagline: "Lumi Beauty Studio: a mobile-first, four-step appointment booking flow with overlap protection",
    status: "live",
    statusNote: "Live demo. Availability is simulated; bookings stay in the visitor's browser.",
    role: "Designer and developer",
    year: "2026",
    stack: STATIC_STACK,
    proves: ["html", "responsive", "forms", "uiux", "a11y", "git"],
    cover: { src: "/shots/booking-app.jpg", alt: "Lumi Beauty Studio booking flow in a phone frame, step 1: choose a service" },
    shots: [{ src: "/shots/booking-mobile.jpg", alt: "Booking flow on a phone", mobile: true }],
    links: [
      { label: "Live demo", href: `${SITE}/demos/booking-app/` },
      { label: "Source code", href: `${REPO}/booking-app` },
    ],
    objective: "A booking flow that a salon's customers can finish on their phones in under a minute.",
    problem: "Booking by chat means back-and-forth messages, double bookings and no clear record of appointments.",
    architecture: {
      diagram: `Step 1 Service ─► Step 2 Date & time ─► Step 3 Details ─► Step 4 Review
                     │
                     └─ isFree(date, start, duration):
                          closed day?  outside hours?  in the past (PHT)?
                          overlaps a simulated or existing booking?
My bookings: list, cancel (frees the slot)    ·   saved in localStorage`,
      notes: [
        "All times are calculated in Philippine Time (UTC+8), whatever the visitor's device time zone.",
        "Simulated 'other clients' bookings are generated from a seeded random function, so the same day always looks the same.",
      ],
    },
    features: [
      "Four steps with a progress stepper, back and edit",
      "Time slots for the next 14 days, hiding closed, past and taken times",
      "Overlap protection for 15- and 30-minute services",
      "My bookings: view and cancel, which releases the slot",
      "Sample confirmation email preview (nothing is sent)",
    ],
    process: [
      "Designed mobile-first inside a phone frame, then let it fill the screen on real phones.",
      "Wrote the time logic (overlaps, Philippine time, closing hours) as small pure functions before the UI.",
    ],
    challenges: [
      { challenge: "Visitors abroad would see wrong times if the browser's time zone were used.", solution: "Compute 'now' and every slot in Philippine Time explicitly (UTC + 8 hours)." },
      { challenge: "Two services of different lengths must never overlap.", solution: "One overlaps() rule (start A < end B and start B < end A) applied to every existing and simulated booking." },
    ],
    results: [...COMMON_RESULTS],
  },
  {
    slug: "northlight-care",
    name: "Healthcare Brand & Booking Site",
    tagline: "Northlight Care: a virtual-care brand with appointment booking, patient, clinician and admin dashboards, and ad concepts",
    status: "live",
    statusNote: "Live self-initiated concept. Not a healthcare provider; bookings are fictional and hold no personal data.",
    role: "Brand, UX and developer",
    year: "2026",
    stack: ["HTML5", "CSS3", "JavaScript (single file, no framework)", "localStorage"],
    proves: ["html", "responsive", "landing", "uiux", "data", "a11y", "git"],
    cover: { src: "/shots/nl-home.jpg", alt: "Northlight Care home page: Feel heard. Care for everyday life." },
    shots: [
      { src: "/shots/nl-admin.jpg", alt: "Admin booking overview with totals, capacity and bookings by service" },
      { src: "/shots/nl-mobile.jpg", alt: "Northlight Care home page on a phone", mobile: true },
    ],
    links: [
      { label: "Live demo", href: `${SITE}/demos/northlight-care/` },
      { label: "Source code", href: `${REPO}/northlight-care` },
    ],
    objective: "Show a complete digital front door for a care provider: brand, landing page, booking, the dashboards staff would use, and campaign concepts.",
    problem: "Patients drop off when booking is confusing, and staff juggle separate tools for the visit queue and daily capacity.",
    architecture: {
      diagram: `Landing page (brand, care options, 3-step booking)
   └─ confirmBooking() ─► bookings in localStorage
                            ├─ Patient view:   your visits + reference numbers
                            ├─ Clinician view: visit queue in date/time order, check-in, complete
                            └─ Admin view:     totals, upcoming, cancelled, today's capacity, by service`,
      notes: [
        "One booking store drives three role-based dashboards, so a booking made as a patient immediately shows in the clinician queue and admin totals.",
        "Dashboard tabs use aria-pressed so screen readers announce which view is active.",
        "Progressive enhancement: when hosted where a shared database is available, bookings sync live between visitors (with a status indicator); on zcsmartdigital.com it falls back to saving in the browser.",
      ],
    },
    features: [
      "Brand system and landing page with care options and a three-step booking",
      "Patient, clinician and admin views switching on one page",
      "Admin KPIs: total, upcoming, completed, cancelled and today's capacity used",
      "Helpful empty states with a next action ('Make the first booking')",
      "Paid-social ad concepts for awareness, consideration and conversion",
    ],
    process: [
      "Started from brand and tone (calm, human), then the patient journey, then the staff views.",
      "Kept all claims honest on the page: no fake research, spend or clinical results.",
    ],
    challenges: [
      { challenge: "Three audiences (patient, clinician, admin) need different views of the same bookings.", solution: "A single data store with separate render functions per role, re-rendered after every change." },
      { challenge: "Healthcare demos can mislead visitors into thinking they are booking real care.", solution: "Clear labels on every dashboard ('sample workspace', 'illustrative only') and a footer disclaimer." },
    ],
    results: [...COMMON_RESULTS],
  },
  {
    slug: "marketing-dashboard",
    name: "Marketing Report Dashboard",
    tagline: "Ellen's Halo-Halo: a campaign dashboard over a CSV dataset with filters, KPIs, a weekly chart and a sortable table",
    status: "live",
    statusNote: "Live demo using a fictional brand's sample data (196 rows).",
    role: "Designer and developer",
    year: "2026",
    stack: [...STATIC_STACK.slice(0, 3), "SVG charts (hand-built)", "CSV"],
    proves: ["html", "data", "responsive", "uiux", "a11y", "perf", "git"],
    cover: { src: "/shots/dash.jpg", alt: "Marketing dashboard with date and platform filters, KPI cards and a weekly bar chart" },
    shots: [
      { src: "/shots/dash-table.jpg", alt: "Sortable campaign comparison table" },
      { src: "/shots/dash-mobile.jpg", alt: "Marketing dashboard on a phone", mobile: true },
    ],
    links: [
      { label: "Live demo", href: `${SITE}/demos/marketing-dashboard/` },
      { label: "Source code", href: `${REPO}/marketing-dashboard` },
    ],
    objective: "Give a small business owner one monthly view of how each ad campaign and platform performed, without opening three ad managers.",
    problem: "Campaign numbers sit in separate platforms and spreadsheets, so owners can't compare cost per lead or see weekly trends.",
    architecture: {
      diagram: `data/ellens-halo-halo-sample-data.csv  (196 rows)
   ▼ data.js
filters (date range, platform, campaign, …) ─► filtered()
   ├─ drawKpis()   spend, leads, CTR, cost per lead
   ├─ drawChart()  weekly bars by platform (SVG, with tooltips)
   ├─ drawTable()  campaign comparison, sortable, aria-sort
   └─ CSV download of exactly the filtered rows`,
      notes: [
        "Charts are generated as SVG by hand, so there is no chart library to download.",
        "Sortable column headers set aria-sort, so screen readers announce the sort order.",
      ],
    },
    features: [
      "Filters by date range, platform and campaign, with an empty state",
      "KPI cards: spend, leads, click-through rate and cost per lead (₱)",
      "Weekly bar chart by platform with tooltips",
      "Sortable campaign comparison table",
      "Download the filtered data as CSV",
    ],
    process: [
      "Designed the sample dataset first so every chart had realistic numbers to show.",
      "Built one filtered() function that every view reads from, so all numbers always agree.",
    ],
    challenges: [
      { challenge: "Filters, KPIs, chart and table drifting out of sync.", solution: "Every view is redrawn from the same filtered() result after any change (update())." },
      { challenge: "The filter bar overflowed on narrow screens.", solution: "Grid columns allowed to shrink (min-width: 0) so inputs wrap instead of pushing the page sideways." },
    ],
    results: [...COMMON_RESULTS],
  },
];

/** The other two items in the website's demo section: creative work, not web applications. */
export const creativeDemos = [
  { name: "Social Media Ad Campaign Set", body: "Coordinated ad creatives, captions and a carousel for a fictional dessert brand's launch.", href: `${SITE}/demos/social-media-campaign/`, img: "/shots/social.jpg" },
  { name: "AI Explainer Video", body: "A short AI-assisted service explainer with voice-over, captions (SRT/VTT) and a transcript.", href: `${SITE}/demos/ai-explainer-video/`, img: "/shots/explainer.jpg" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
