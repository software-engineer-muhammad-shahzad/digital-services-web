import Link from "next/link";

// Shown for any address that does not exist.
export default function NotFound() {
  return (
    <section className="container-x py-24 text-center">
      <h1 className="text-4xl">Page not found</h1>
      <p className="mt-4 text-muted">This page does not exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-8">Back to Home</Link>
    </section>
  );
}
