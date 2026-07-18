"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="grid md:grid-cols-2 border-b"
      style={{ minHeight: "calc(100vh - 64px)", borderColor: "var(--color-border)" }}
    >
      {/* ── LEFT ── */}
      <div
        className="flex flex-col justify-between border-r"
        style={{ padding: "80px 56px", borderColor: "var(--color-border)" }}
      >
        <div>
          <p
            className="text-xs uppercase tracking-widest mb-10"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}
          >
            Computer Engineering · University of San Carlos · Class of 2026
          </p>

          <h1
            className="font-light leading-none mb-8"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(52px, 5.2vw, 76px)",
              letterSpacing: "-0.03em",
              lineHeight: 1.06,
            }}
          >
            Engineer.<br />
            <em className="font-light">Researcher.</em><br />
            <strong className="font-bold block" style={{ color: "var(--color-accent)" }}>
              Builder.
            </strong>
          </h1>

          <ul className="flex flex-col gap-2.5 mb-14">
            {[
              "Machine Learning & Computer Vision",
              "Full-Stack Web — Next.js · Laravel",
              "Embedded Systems & Hardware Design",
              "Mobile App Development · React Native",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm"
                style={{ color: "var(--color-muted)" }}
              >
                <span
                  className="w-1 h-1 rounded-full shrink-0"
                  style={{ background: "var(--color-accent)" }}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3 flex-wrap">
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-sm transition-all duration-200 hover:-translate-y-px"
            style={{ background: "var(--color-txt)", color: "var(--color-bg)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--color-txt)")}
          >
            View my work ↓
          </a>
          <a
            href="/Piolo-Pascual-E.-Besinga-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm rounded-sm border transition-all duration-200"
            style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-muted)";
              e.currentTarget.style.color = "var(--color-txt)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border)";
              e.currentTarget.style.color = "var(--color-muted)";
            }}
          >
            Download resume
          </a>
        </div>
      </div>

      {/* ── RIGHT ── */}
      <div className="flex flex-col">
        {/* Featured thesis card */}
        <div
          className="flex-1 relative overflow-hidden flex flex-col justify-between"
          style={{ background: "var(--color-bg-dark)", color: "#F6F3ED", padding: "52px 48px" }}
        >
          {/* Glow */}
          <div
            className="absolute pointer-events-none rounded-full"
            style={{
              top: -80, right: -80, width: 320, height: 320,
              background: "radial-gradient(circle, rgba(184,58,18,0.15) 0%, transparent 70%)",
            }}
          />

          <div>
            <p
              className="text-xs uppercase tracking-widest mb-7 flex items-center gap-2"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
            >
              <span className="inline-block w-5 h-px" style={{ background: "var(--color-accent)" }} />
              Senior Thesis · Computer Vision · USC
            </p>

            <h2
              className="font-semibold leading-tight mb-4"
              style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: "-0.02em" }}
            >
              Automated Imaging System for Microplastics Sample Classification Using Convolutional Neural Network
            </h2>

            <p className="text-sm leading-relaxed mb-7" style={{ color: "rgba(246,243,237,0.58)" }}>
              Redesigned C.Scope.AI — reducing unit size by 42%, cutting cost from ₱14,500 to ₱8,934,
              achieving an 11.71% detection speedup with 1.5 GB memory savings, and building a local
              retraining pipeline that improved model generalization by 3.6% AP on unseen data.
            </p>

            <div
              className="border-t pt-7 mb-7"
              style={{ borderColor: "rgba(255,255,255,0.07)" }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-4"
                style={{ fontFamily: "var(--font-mono)", color: "rgba(246,243,237,0.3)" }}
              >
                // Engineering Process
              </p>
              <div className="flex flex-col gap-2.5">
                {[
                  ["01", "Redesigned XY platform — stacked-gantry to H-Bot, 42% smaller footprint"],
                  ["02", "Re-architected software from Docker to localized monolithic — eliminating 1.5 GB overhead"],
                  ["03", "Built 6-stage retraining pipeline with Optuna HPO and difficulty-stratified data selection"],
                  ["04", "Validated with USC Biology Department"],
                ].map(([n, text]) => (
                  <div key={n} className="flex gap-3.5 text-sm" style={{ color: "rgba(246,243,237,0.62)" }}>
                    <span
                      className="text-xs pt-0.5 min-w-4.5"
                      style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
                    >
                      {n}
                    </span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-end">
            <div className="flex gap-7">
              {[
                ["42%", "Size Reduction"],
                ["11.7%", "Speed Gain"],
                ["₱8,934", "Unit Cost"],
              ].map(([num, label]) => (
                <div key={label}>
                  <div
                    className="font-bold leading-none"
                    style={{ fontFamily: "var(--font-display)", fontSize: 32, color: "#F6F3ED" }}
                  >
                    {num}
                  </div>
                  <div
                    className="text-xs uppercase tracking-widest mt-1"
                    style={{ fontFamily: "var(--font-mono)", color: "rgba(246,243,237,0.38)" }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/projects/cscope-v2"
              className="text-xs uppercase tracking-wider px-4 py-2.5 rounded-sm border transition-all duration-200"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-accent)",
                borderColor: "rgba(184,58,18,0.4)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-accent)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--color-accent)";
              }}
            >
              Read thesis ↗
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-3 border-t" style={{ borderColor: "var(--color-border)" }}>
          {[
            ["Plug-and-Play", "Streamlined Deployment"],
            ["1.5 GB", "Memory Saved"],
            ["Dec '25", "Thesis Defended"],
          ].map(([num, label], i) => (
            <div
              key={label}
              className="px-7 py-5"
              style={{ borderRight: i < 2 ? `1px solid var(--color-border)` : "none" }}
            >
              <div
                className="font-bold leading-none"
                style={{ fontFamily: "var(--font-display)", fontSize: 26 }}
              >
                {num}
              </div>
              <div
                className="text-xs uppercase tracking-widest mt-1"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
