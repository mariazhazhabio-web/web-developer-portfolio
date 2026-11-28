import type { Metadata } from "next";
import { Download } from "lucide-react";
import { profile } from "@/lib/profile";

export const metadata: Metadata = { title: "Resume", description: `Resume of ${profile.name}, ${profile.title}.` };

// ATS-friendly: one column, real text (no images or tables for content), standard section headings.
// The downloadable PDF is printed from this exact page by scripts/make-resume-pdf.mjs.
export default function Resume() {
  return (
    <div className="container-page max-w-3xl py-10">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">Plain-text resume, readable by applicant tracking systems.</p>
        <a href={profile.resumePdf} download className="btn btn-primary"><Download aria-hidden className="size-4" /> Download PDF</a>
      </div>

      <article className="resume space-y-6 text-[15px] leading-relaxed">
        <header>
          <h1 className="font-display text-3xl font-bold text-primary">{profile.name}</h1>
          <p className="mt-1 text-lg font-semibold text-accent">Website Developer · Next.js, React, TypeScript, Supabase</p>
          <p className="mt-2 text-sm text-muted">
            Quezon City, Philippines (remote) · {profile.email} · github.com/mariazhazhabio-web · zcsmartdigital.com
            {profile.linkedin && <> · {profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</>}
          </p>
        </header>

        <section>
          <h2 className="resume-h">Summary</h2>
          <p>AI-assisted full-stack web developer and founder of ZC Smart Digital. I build responsive business websites, landing pages and web applications with Next.js, React, TypeScript, Tailwind CSS and Supabase, and I deliver them tested and documented. My business website, zcsmartdigital.com, hosts eight live demonstration projects, including a real-estate listing site, a lead-to-CRM workflow, an AI chatbot with in-browser machine learning, a booking app and a marketing dashboard. I bring 18 years of public-service experience in technical documentation, quality review and stakeholder coordination.</p>
        </section>

        <section>
          <h2 className="resume-h">Technical Skills</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li><b>Frontend:</b> HTML5, CSS3, JavaScript, TypeScript, React 19, Next.js 16 (App Router, Server Components, Server Actions), Tailwind CSS, responsive and mobile-first design, accessibility (WCAG 2.2 AA)</li>
            <li><b>Backend:</b> Supabase (PostgreSQL, Auth, Storage, Edge Functions), SQL migrations, Row Level Security, REST API integration, webhooks, OAuth, Zod validation, Node.js</li>
            <li><b>Testing and quality:</b> Vitest, Node test runner, Playwright end-to-end, axe accessibility testing, ESLint, code review</li>
            <li><b>Tools and delivery:</b> Git, GitHub (branches, pull requests), Vercel, Netlify, Cloudflare Workers, technical documentation, AI-assisted development with Claude</li>
          </ul>
        </section>

        <section>
          <h2 className="resume-h">Web Development Projects (live at zcsmartdigital.com/demos)</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">ZC Smart Digital website · HTML5, CSS3, JavaScript, Cloudflare Workers · 2026 (live)</h3>
              <ul className="list-disc pl-5">
                <li>Designed and built a business website with eight service landing pages, SEO metadata, structured data and security headers, plus a filterable portfolio of eight demos.</li>
                <li>Checked every page at 320, 375 and 768 px for horizontal scrolling and for correct heading and landmark structure.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Real Estate Listing Website · JavaScript, hash routing, localStorage</h3>
              <ul className="list-disc pl-5"><li>Built property search and filters, shareable property pages, an inquiry form with Philippine mobile-number validation, and a lead tracker.</li></ul>
            </div>
            <div>
              <h3 className="font-semibold">Lead-to-CRM Workflow · JavaScript, event-based data model</h3>
              <ul className="list-disc pl-5"><li>Automated inquiry → contact → deal → email and team-alert previews, with email normalization to prevent duplicate contacts; receives leads from two other demos.</li></ul>
            </div>
            <div>
              <h3 className="font-semibold">AI Chatbot and Lead Scoring · JavaScript, Naive Bayes, logistic regression</h3>
              <ul className="list-disc pl-5"><li>Wrote an in-browser intent classifier (8 intents, 78% leave-one-out accuracy) and a lead scorer (70% on held-out synthetic data vs a 51% baseline) that hands booked viewings to the CRM.</li></ul>
            </div>
            <div>
              <h3 className="font-semibold">Booking App Interface · JavaScript, mobile-first</h3>
              <ul className="list-disc pl-5"><li>Built a four-step booking flow with Philippine-time slots, overlap protection for different service lengths, and cancellation that frees the slot.</li></ul>
            </div>
            <div>
              <h3 className="font-semibold">Healthcare Brand and Booking Site · JavaScript</h3>
              <ul className="list-disc pl-5"><li>Built a landing page and booking flow driving patient, clinician and admin dashboards from one booking store.</li></ul>
            </div>
            <div>
              <h3 className="font-semibold">Marketing Report Dashboard · JavaScript, SVG, CSV</h3>
              <ul className="list-disc pl-5"><li>Built filters, KPI cards, a hand-drawn SVG weekly chart, a sortable table and a filtered CSV export over a 196-row dataset.</li></ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="resume-h">Experience</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">Founder and Web Developer · ZC Smart Digital · 2026 to present</h3>
              <ul className="list-disc pl-5">
                <li>Plan, design, build, test and deploy websites and web applications; write requirements, architecture notes and handover guides.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Government Professional, Administrative, Policy and Technical Roles · Public Service · 2008 to present</h3>
              <ul className="list-disc pl-5">
                <li>Prepare and review reports, memoranda, technical assessments and presentations for accuracy and consistency.</li>
                <li>Coordinate activities and stakeholders, track deliverables and communicate requirements clearly.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Earlier experience · Customer Service and Online English Teaching</h3>
              <ul className="list-disc pl-5"><li>Built professional English communication, remote work and customer-support skills.</li></ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="resume-h">Education and Licences</h2>
          <ul className="list-disc pl-5">
            {profile.education.map((e) => <li key={e}>{e}</li>)}
            <li>{profile.licenses.join(" · ")}</li>
          </ul>
        </section>
      </article>
    </div>
  );
}
