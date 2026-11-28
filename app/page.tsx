import Link from "next/link";
import { ArrowRight, Download, GitBranch, Mail, Globe, CheckCircle2 } from "lucide-react";
import { creativeDemos, projects, requirements, type RequirementKey } from "@/lib/projects";
import { profile, skills } from "@/lib/profile";
import { Screenshot, SectionTitle, StatusBadge, Tag } from "@/components/ui";

// Checked 28 Nov 2026: every demo is live and passes the responsive and structure checks.
const stats = [
  { value: "8", label: "live demos on zcsmartdigital.com you can try right now" },
  { value: "6", label: "interactive web apps, written in plain HTML, CSS and JavaScript" },
  { value: "18 yrs", label: "public-service experience in documentation and quality review" },
];

export default function Home() {
  const evidence = (Object.keys(requirements) as RequirementKey[]).map((key) => ({
    key,
    label: requirements[key],
    projects: projects.filter((p) => p.proves.includes(key)),
  }));

  return (
    <>
      {/* Hero */}
      <section className="container-page grid items-center gap-10 pb-16 pt-12 sm:pt-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow">{profile.title}</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl">
            I build business websites and web apps that work, are tested, and are easy to maintain.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">See my projects <ArrowRight aria-hidden className="size-4" /></a>
            <a href={profile.resumePdf} className="btn btn-ghost" download><Download aria-hidden className="size-4" /> Download resume (PDF)</a>
          </div>
          <p className="mt-6 text-sm text-muted">{profile.location}</p>
        </div>
        <div className="relative">
          <Screenshot src="/shots/zc-demos-section.jpg" alt="The demonstration projects section of zcsmartdigital.com" priority />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile/maria-bio-headshot-square.jpg" alt={`Portrait of ${profile.name}`} width={120} height={120}
            className="absolute -bottom-6 -left-4 size-24 rounded-2xl border-4 border-bg object-cover shadow-[var(--shadow)] sm:size-28" />
        </div>
      </section>

      <section aria-label="At a glance" className="container-page">
        <ul className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <li key={s.label} className="card p-5">
              <p className="font-display text-3xl font-bold text-accent">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <section className="container-page mt-24" aria-labelledby="projects">
        <SectionTitle id="projects" eyebrow="Featured work" title="Projects"
          intro="The demonstration projects from my business website, zcsmartdigital.com. Every one is live: open the demo, try it, and read the source code on GitHub. The businesses are fictional and the data is sample data." />
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug} className="card flex flex-col overflow-hidden">
              <Link href={`/projects/${p.slug}/`} className="group flex flex-1 flex-col" aria-label={`${p.name} case study`}>
                <div className="border-b border-border bg-surface-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover.src} alt="" loading="lazy" width={1440} height={900} className="aspect-[16/10] w-full object-cover object-top transition group-hover:scale-[1.01]" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-primary">{p.name}</h3>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="mt-2 text-muted">{p.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.slice(0, 5).map((s) => <Tag key={s}>{s}</Tag>)}</div>
                  <p className="mt-auto pt-5 text-sm font-semibold text-accent">Read the case study <ArrowRight aria-hidden className="inline size-4" /></p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 font-display text-xl font-bold text-primary">Also in the demo section: creative work</h3>
        <ul className="mt-4 grid gap-6 md:grid-cols-2">
          {creativeDemos.map((c) => (
            <li key={c.name} className="card flex gap-4 overflow-hidden p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt="" loading="lazy" width={1440} height={900} className="h-24 w-36 shrink-0 rounded-lg border border-border object-cover object-top" />
              <div>
                <a href={c.href} className="font-semibold text-accent underline-offset-4 hover:underline">{c.name} ↗</a>
                <p className="mt-1 text-sm text-muted">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Video, campaign and documentation work is in my{" "}
          <a className="font-medium text-accent underline-offset-4 hover:underline" href={profile.creativePortfolio}>full creative portfolio</a>.
        </p>
      </section>

      {/* Requirement map */}
      <section className="container-page mt-24" aria-labelledby="skills">
        <SectionTitle id="skills" eyebrow="Skills, with proof" title="What I work with"
          intro="Each skill links to the projects where you can see it in use." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.group} className="card p-5">
              <h3 className="font-display text-lg font-bold text-primary">{g.group}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Job skills and the projects that demonstrate them</caption>
            <thead className="bg-surface-2 text-xs uppercase tracking-wide text-muted">
              <tr><th scope="col" className="px-4 py-3">Skill</th><th scope="col" className="px-4 py-3">Where to see it</th></tr>
            </thead>
            <tbody>
              {evidence.map((e) => (
                <tr key={e.key} className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-medium"><CheckCircle2 aria-hidden className="mr-2 inline size-4 text-accent" />{e.label}</th>
                  <td className="px-4 py-3">
                    {e.projects.map((p, i) => (
                      <span key={p.slug}>{i > 0 && ", "}<Link className="text-accent underline-offset-4 hover:underline" href={`/projects/${p.slug}/`}>{p.name}</Link></span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* How I work */}
      <section className="container-page mt-24" aria-labelledby="process">
        <SectionTitle id="process" eyebrow="How I work" title="From brief to deployed site" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Understand", "Clarify goals, users and must-haves; confirm scope in writing."],
            ["Plan", "Pages, data model, wireframes and a checklist of acceptance criteria."],
            ["Build", "Small commits on a branch; validation and error states from day one."],
            ["Test", "Automated tests, phone/tablet/desktop checks, accessibility and speed."],
            ["Ship & report", "Pull request, review, deploy, handover guide and a progress report."],
          ].map(([t, d], i) => (
            <li key={t} className="card p-5">
              <p className="font-mono text-sm text-accent">0{i + 1}</p>
              <h3 className="mt-1 font-display font-bold text-primary">{t}</h3>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* About */}
      <section className="container-page mt-24 grid gap-10 lg:grid-cols-[1.4fr_1fr]" aria-labelledby="about">
        <div>
          <SectionTitle id="about" eyebrow="About me" title={`Hi, I'm ${profile.shortName}.`} />
          <div className="space-y-4 text-muted">{profile.about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
        </div>
        <div className="card self-start p-6">
          <h3 className="font-display text-lg font-bold text-primary">Education</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">{profile.education.map((e) => <li key={e}>{e}</li>)}</ul>
          <h3 className="mt-6 font-display text-lg font-bold text-primary">Licences</h3>
          <ul className="mt-3 space-y-1 text-sm text-muted">{profile.licenses.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      </section>

      {/* Contact */}
      <section className="container-page mt-24" aria-labelledby="contact">
        <div className="card bg-primary p-8 sm:p-12" style={{ background: "linear-gradient(135deg,#0f2a44,#064e3b)" }}>
          <h2 id="contact" className="font-display text-3xl font-bold text-white">Let&apos;s build something together</h2>
          <p className="mt-3 max-w-2xl text-emerald-50/90">I&apos;m available for remote website development work. Email is the fastest way to reach me; I reply within one business day (Asia/Manila time).</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn bg-white text-[#0f2a44]"><Mail aria-hidden className="size-4" /> {profile.email}</a>
            <a href={profile.github} className="btn border border-white/40 text-white"><GitBranch aria-hidden className="size-4" /> GitHub</a>
            <a href={profile.business.url} className="btn border border-white/40 text-white"><Globe aria-hidden className="size-4" /> {profile.business.name}</a>
            {profile.linkedin && <a href={profile.linkedin} className="btn border border-white/40 text-white">LinkedIn</a>}
          </div>
        </div>
      </section>
    </>
  );
}
