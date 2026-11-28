import Link from "next/link";
import { profile } from "@/lib/profile";

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/resume/", label: "Resume" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-primary">
          <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-accent text-sm text-white">MB</span>
          <span className="hidden sm:inline">{profile.shortName}</span>
          <span className="sr-only sm:hidden">{profile.name}, home</span>
        </Link>
        <nav aria-label="Main">
          {/* Plain CSS-free disclosure: <details> works without JavaScript and is keyboard accessible. */}
          <details className="relative md:hidden">
            <summary className="btn btn-ghost cursor-pointer list-none px-3" aria-label="Open menu">Menu</summary>
            <ul className="card absolute right-0 mt-2 w-48 p-2">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="block rounded-lg px-3 py-2.5 hover:bg-surface-2">{n.label}</a></li>
              ))}
            </ul>
          </details>
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface-2 hover:text-text">{n.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border py-10 text-sm text-muted">
      <div className="container-page flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.name}. Built with Next.js, TypeScript and Tailwind CSS, with AI assistance.</p>
        <p className="flex gap-4">
          <a className="underline-offset-4 hover:underline" href={profile.github}>GitHub</a>
          <a className="underline-offset-4 hover:underline" href={profile.business.url}>{profile.business.name}</a>
          {profile.linkedin && <a className="underline-offset-4 hover:underline" href={profile.linkedin}>LinkedIn</a>}
        </p>
      </div>
    </footer>
  );
}
