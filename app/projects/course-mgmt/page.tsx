import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ProjectPage() {
  return (
    <>
      <Nav />
      <main className="px-14 py-20" style={{ padding: "80px 56px" }}>
        <Link
          href="/#work"
          className="text-xs uppercase tracking-widest flex items-center gap-2 mb-10"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)" }}
        >
          ← Back to work
        </Link>
        <h1
          className="text-4xl font-semibold tracking-tight mb-6"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
        >
          Case study coming soon.
        </h1>
        <p className="text-sm" style={{ color: "var(--color-muted)" }}>
          This project spotlight is being written. Check back soon.
        </p>
      </main>
      <Footer />
    </>
  );
}
