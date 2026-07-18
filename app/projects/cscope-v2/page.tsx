"use client";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function CScopeV2() {
  return (
    <>
      <Nav />
      <main>
        {/* Header */}
        <div className="px-14 py-16 border-b" style={{ borderColor: "var(--color-border)", padding: "64px 56px" }}>
          <Link
            href="/#work"
            className="text-xs uppercase tracking-widest flex items-center gap-2 mb-8 transition-colors duration-200"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--color-accent)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted)")}
          >
            ← Back to work
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span
              className="text-xs uppercase tracking-widest px-2.5 py-1 rounded-sm"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)", background: "rgba(184,58,18,0.08)" }}
            >
              Senior Thesis
            </span>
            <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>
              University of San Carlos · December 2025
            </span>
          </div>

          <h1
            className="font-semibold leading-tight tracking-tight mb-6"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)", letterSpacing: "-0.025em", maxWidth: 760 }}
          >
            C.Scope.AI V2 — Automated Imaging System for Microplastics Sample Classification
          </h1>

          <p className="text-base leading-relaxed mb-10" style={{ color: "var(--color-muted)", maxWidth: 680 }}>
            Version 2 of C.Scope.AI — a complete redesign of the hardware, software architecture, and established machine
            learning retraining pipeline of an automated microplastic imaging system originally developed in collaboration
            with the USC Biology Department and the SEA-MaP / ASEAN regional microplastics program.
          </p>

          {/* Metrics row */}
          <div className="grid grid-cols-4 border rounded-sm overflow-hidden" style={{ borderColor: "var(--color-border)" }}>
            {[
              ["42%", "Footprint Reduction"],
              ["55%", "Height Reduction"],
              ["11.71%", "Detection Speedup"],
              ["₱8,934", "Unit Cost (from ₱14,500)"],
            ].map(([num, label], i) => (
              <div key={label} className="px-8 py-6" style={{ borderRight: i < 3 ? `1px solid var(--color-border)` : "none" }}>
                <div className="font-bold leading-none mb-1.5" style={{ fontFamily: "var(--font-display)", fontSize: 32 }}>{num}</div>
                <div className="text-xs uppercase tracking-widest" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Body — 2 col */}
        <div className="grid border-b" style={{ gridTemplateColumns: "2fr 1fr", borderColor: "var(--color-border)" }}>
          {/* Main content */}
          <div className="px-14 py-12 border-r" style={{ padding: "56px", borderColor: "var(--color-border)" }}>

            {[
              {
                heading: "The Problem",
                body: `The initial C.Scope.AI system (V1) proved that automated computer vision could replace manual microplastic microscopy — but the hardware and software introduced new problems. The XY platform was oversized for its micro-movement application: built on heavy aluminum extrusions and a stacked-gantry mechanism, it was too large to integrate with most existing lab microscopes. The software relied on Docker containerization to serve the ML model via HTTP, introducing high memory overhead (~1.9 GB total), serialization latency, and a complex multi-step setup that required developer involvement. Additionally, the model had no mechanism for incorporating new field data — making long-term accuracy improvement impossible without developer-side intervention.`,
              },
              {
                heading: "Hardware Redesign — H-Bot XY Platform",
                body: `The stacked-gantry mechanism was replaced with a planar H-Bot configuration — a belt-driven system where two stationary NEMA 17 stepper motors coordinate to produce XY motion across a single plane. This eliminated the vertical stacking of the original design entirely. The entire platform was designed to be 3D-printable within a standard 220mm printer bed, using 8mm steel rods and LM8UU bearings instead of expensive aluminum extrusions. Five design iterations refined the structure from an initial rack-and-pinion prototype through increasingly refined H-Bot frames, culminating in a unified four-corner base with integrated motor slots and click-fit rod retention. Belt tension was calibrated through systematic testing, establishing an optimal 10-tooth exposure setting that minimized positional error. Results: 42% smaller footprint, 55% lower height profile, cost reduced from ₱14,530 to ₱8,934.`,
              },
              {
                heading: "Software Architecture Redesign",
                body: `The Docker containerization layer was eliminated entirely. The ML model was extracted from its container and embedded directly into the application's runtime using PyTorch's shared memory — allowing raw image tensors to be passed directly to the CPU without serialization overhead. This reduced total memory usage from ~1,910 MB to ~450 MB (a saving of ~1,459 MB / 1.5 GB). Detection speedup on an Intel Core i3-1115G4 was 9.80% for the binary model and 11.71% for the multiclass model. Setup was simplified from a multi-stage Docker/WSL dependency chain to a single standalone executable built with PyInstaller.`,
              },
              {
                heading: "Local Retraining Pipeline",
                body: `A 6-stage automated retraining pipeline was built into the application: (1) Environment & Model Setup, (2) Dataset Mining, (3) Data Filtering, (4) Data Combination, (5) Training Data Preparation, and (6) Training & Evaluation. Hyperparameter optimization used Optuna's Tree-structured Parzen Estimator (TPE) across 40 trials — identifying a base learning rate of 1.51×10⁻⁵ and 1,358 max iterations as optimal (Trial 20, Seed 2025). Transfer learning techniques included Progressive Unfreezing (freezing stem and res2), Differential Learning Rate ("Backbone Chilling" — 0.1× multiplier on res3-res5), and Dynamic Iteration Scaling (maintaining ~32 epochs regardless of dataset size). Difficulty-stratified data selection used a 40% Hard / 40% Medium / 20% Easy split with a 150% anchor ratio. The optimal model achieved a 101% improvement on the retrain set (83.10 AP vs 41.19 AP) while retaining 99.8% of original detection capability on the anchor set.`,
              },
              {
                heading: "Validation & Deployment",
                body: `The system was evaluated by the Biology Department of the University of San Carlos — the primary end-user under the SEA-MaP / ASEAN regional microplastics monitoring program. Feedback was collected through researcher interviews and incorporated into subsequent iterations. The final system was packaged as a standalone Windows executable (PolyVision) distributed via GitHub, with a comprehensive user guide enabling non-technical researchers to operate and retrain the system independently.`,
              },
              {
                heading: "What We'd Do Differently",
                body: `The retraining pipeline was validated against legacy V1 field data rather than new V2 field data — because V2 had not yet been deployed long enough to generate a new dataset. This means real-world generalization beyond the test set is still unproven. GPU acceleration (CUDA/ROCm) would also substantially improve training time; the current pipeline runs CPU-only to match the constrained hardware typical of research labs. Future iterations should also explore newer object detection architectures beyond Faster R-CNN and consider integrating small language models for multimodal classification support.`,
              },
            ].map(({ heading, body }) => (
              <div key={heading} className="mb-10">
                <h2
                  className="text-xl font-semibold mb-3 tracking-tight"
                  style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}
                >
                  {heading}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>{body}</p>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="px-10 py-12 flex flex-col gap-10" style={{ padding: "56px 40px" }}>

            {/* Team */}
            <div>
              <p className="text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Team</p>
              <div className="flex flex-col gap-2">
                {[
                  { name: "Piolo Pascual E. Besinga", role: "Software & Hardware Integration" },
                  { name: "Ivor Louisetyne Canque", role: "Machine Learning" },
                  { name: "Lysander S. Uy", role: "Hardware & CAD/Design" },
                ].map(({ name, role }) => (
                  <div key={name} className="py-3 border-b" style={{ borderColor: "var(--color-border)" }}>
                    <div className="text-sm font-medium" style={{ color: "var(--color-txt)" }}>{name}</div>
                    <div className="text-xs mt-0.5" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{role}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Advisers */}
            <div>
              <p className="text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Advisers</p>
              <div className="flex flex-col gap-2">
                {[
                  { name: "Dr. Luis Gerardo S. Cañete, Jr.", role: "Main Adviser" },
                  { name: "Dr. Philip Virgil B. Astillo", role: "Assistant Adviser" },
                ].map(({ name, role }) => (
                  <div key={name} className="py-3 border-b" style={{ borderColor: "var(--color-border)" }}>
                    <div className="text-sm font-medium" style={{ color: "var(--color-txt)" }}>{name}</div>
                    <div className="text-xs mt-0.5" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{role}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack */}
            <div>
              <p className="text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Tech Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {["PyTorch", "Detectron2", "OpenCV", "Python", "PyQt5", "Optuna", "GRBL", "Arduino", "3D Printing / CAD", "SQLite", "COCO Format"].map(t => (
                  <span key={t} className="text-xs px-2 py-1 rounded-sm border" style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)", borderColor: "var(--color-border)" }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <p className="text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Links</p>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Full Thesis PDF", href: "/Group I_Thesis_Mansuscript.pdf", arrow: "↗" },
                  { label: "GitHub Repository", href: "https://github.com/pioloebarle/PolyVision-v2.0", arrow: "↗" },
                ].map(({ label, href, arrow }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-sm border text-sm transition-colors duration-200"
                    style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--color-accent)"; e.currentTarget.style.color = "var(--color-accent)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--color-border)"; e.currentTarget.style.color = "var(--color-muted)"; }}
                  >
                    {label} <span>{arrow}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Next project */}
        <div className="px-14 py-10 flex justify-between items-center" style={{ padding: "40px 56px" }}>
          <Link href="/#work" className="text-sm transition-colors duration-200" style={{ color: "var(--color-muted)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--color-txt)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted)")}
          >
            ← All projects
          </Link>
          <Link href="/projects/mamas-recipe" className="text-sm transition-colors duration-200" style={{ color: "var(--color-muted)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--color-txt)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted)")}
          >
            Next: Mama&apos;s Recipe →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
