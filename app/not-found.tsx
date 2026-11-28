import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-primary">Page not found</h1>
      <p className="mt-3 text-muted">The link may be mistyped or the page may have moved.</p>
      <Link href="/" className="btn btn-primary mt-8">Back to the homepage</Link>
    </div>
  );
}
