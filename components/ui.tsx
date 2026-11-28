import { statusLabel, type Status } from "@/lib/projects";

const statusStyle: Record<Status, string> = {
  live: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
  completed: "bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-200",
  preview: "bg-violet-100 text-violet-900 dark:bg-violet-950 dark:text-violet-200",
  development: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
  prototype: "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[status]}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {statusLabel[status]}
    </span>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md border border-border bg-surface-2 px-2 py-0.5 text-xs font-medium text-muted">{children}</span>;
}

export function SectionTitle({ eyebrow, title, intro, id }: { eyebrow?: string; title: string; intro?: string; id?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-2 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
    </div>
  );
}

/** Screenshot in a light browser-window frame. Plain <img> because the site is a static export. */
export function Screenshot({ src, alt, mobile, priority }: { src: string; alt: string; mobile?: boolean; priority?: boolean }) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow)] ${mobile ? "mx-auto max-w-[260px]" : ""}`}>
      {!mobile && (
        <div aria-hidden className="flex gap-1.5 border-b border-border bg-surface-2 px-3 py-2">
          <span className="size-2.5 rounded-full bg-red-400" /><span className="size-2.5 rounded-full bg-amber-400" /><span className="size-2.5 rounded-full bg-emerald-400" />
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" width={mobile ? 780 : 1440} height={mobile ? 1688 : 900} className="block h-auto w-full" />
    </figure>
  );
}
