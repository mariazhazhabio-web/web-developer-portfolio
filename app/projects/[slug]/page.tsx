import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Lock } from "lucide-react";
import { getProject, projects, requirements } from "@/lib/projects";
import { Screenshot, StatusBadge, Tag } from "@/components/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.name} case study`, description: p.tagline, openGraph: { images: [p.cover.src] } } : {};
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <h2 id={id} className="font-display text-2xl font-bold text-primary">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];
  const wide = p.shots.filter((s) => !s.mobile);
  const phones = p.shots.filter((s) => s.mobile);

  return (
    <article className="container-page pt-10">
      <Link href="/#projects" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-text">
        <ArrowLeft aria-hidden className="size-4" /> All projects
      </Link>

      <header className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3"><p className="eyebrow">Case study · {p.year}</p><StatusBadge status={p.status} /></div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-primary sm:text-5xl">{p.name}</h1>
          <p className="mt-4 text-lg text-muted">{p.tagline}</p>
          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            <div className="card p-4"><dt className="font-semibold">My role</dt><dd className="mt-1 text-muted">{p.role}</dd></div>
            <div className="card p-4"><dt className="font-semibold">Status</dt><dd className="mt-1 text-muted">{p.statusNote}</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} className="btn btn-primary" rel="noopener" target="_blank">
                {l.label} <ExternalLink aria-hidden className="size-4" /><span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
          {p.codeNote && <p className="mt-4 flex items-start gap-2 text-sm text-muted"><Lock aria-hidden className="mt-0.5 size-4 shrink-0" />{p.codeNote}</p>}
        </div>
        <Screenshot src={p.cover.src} alt={p.cover.alt} priority />
      </header>

      <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        {/* min-w-0 lets the wide architecture diagram scroll inside its box instead of widening the page on phones. */}
        <div className="min-w-0">
          <Block id="objective" title="Objective"><p className="text-muted">{p.objective}</p></Block>
          <Block id="problem" title="Business problem"><p className="text-muted">{p.problem}</p></Block>

          <Block id="architecture" title="System architecture">
            <pre className="diagram card p-5" aria-label="Architecture diagram">{p.architecture.diagram}</pre>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">{p.architecture.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </Block>

          <Block id="features" title="Key functionality">
            <ul className="grid gap-2 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="card p-4 text-sm">{f}</li>)}</ul>
          </Block>

          {(wide.length > 0 || phones.length > 0) && (
            <Block id="screens" title="Screenshots">
              <div className="grid gap-6 md:grid-cols-2">{wide.map((s) => <Screenshot key={s.src} {...s} />)}</div>
              {phones.length > 0 && <div className="mt-6 flex flex-wrap justify-center gap-6">{phones.map((s) => <Screenshot key={s.src} {...s} />)}</div>}
            </Block>
          )}

          <Block id="process" title="Development process">
            <ol className="list-decimal space-y-2 pl-5 text-muted">{p.process.map((s) => <li key={s}>{s}</li>)}</ol>
          </Block>

          <Block id="challenges" title="Technical challenges and solutions">
            <div className="space-y-4">
              {p.challenges.map((c) => (
                <div key={c.challenge} className="card grid gap-3 p-5 md:grid-cols-2">
                  <div><p className="text-xs font-bold uppercase tracking-wide text-muted">Challenge</p><p className="mt-1">{c.challenge}</p></div>
                  <div><p className="text-xs font-bold uppercase tracking-wide text-accent">Solution</p><p className="mt-1">{c.solution}</p></div>
                </div>
              ))}
            </div>
          </Block>

          <Block id="results" title="Verified results">
            <ul className="space-y-2">{p.results.map((r) => <li key={r} className="flex gap-2"><span aria-hidden className="text-accent">✓</span>{r}</li>)}</ul>
          </Block>
        </div>

        <aside className="mt-14 lg:sticky lg:top-24 lg:self-start" aria-label="Project facts">
          <div className="card p-5">
            <h2 className="font-display font-bold text-primary">Technologies</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">{p.stack.map((s) => <Tag key={s}>{s}</Tag>)}</div>
            <h2 className="mt-6 font-display font-bold text-primary">Skills shown</h2>
            <ul className="mt-3 space-y-1 text-sm text-muted">{p.proves.map((k) => <li key={k}>{requirements[k]}</li>)}</ul>
          </div>
        </aside>
      </div>

      <nav aria-label="Next project" className="mt-20 border-t border-border pt-8">
        <Link href={`/projects/${next.slug}/`} className="group block">
          <p className="text-sm text-muted">Next case study</p>
          <p className="font-display text-2xl font-bold text-primary group-hover:text-accent">{next.name} →</p>
        </Link>
      </nav>
    </article>
  );
}
