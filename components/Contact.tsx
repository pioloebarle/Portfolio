"use client";

const links = [
  { label: "GitHub", sub: "github.com/pioloebarle", arrow: "↗", href: "https://github.com/pioloebarle" },
  { label: "LinkedIn", sub: "linkedin.com/in/piolobesinga", arrow: "↗", href: "https://www.linkedin.com/in/piolobesinga/" },
  { label: "Resume", sub: "Download PDF · Piolo Pascual E. Besinga", arrow: "↓", href: "/Piolo-Pascual-E.-Besinga-Resume.pdf" },
  { label: "Senior Thesis", sub: "C.Scope.AI V2 · Microplastics Detection · USC 2025", arrow: "↗", href: "/Group I_Thesis_Mansuscript.pdf" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="grid border-b"
      style={{ gridTemplateColumns: "1fr 1fr", borderColor: "var(--color-border)" }}
    >
      {/* Left */}
      <div
        className="border-r"
        style={{ padding: "72px 56px", borderColor: "var(--color-border)" }}
      >
        <div
          className="flex items-center gap-2.5 text-xs uppercase tracking-widest mb-7"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
        >
          <span className="inline-block w-7 h-px" style={{ background: "var(--color-accent)" }} />
          Get in touch
        </div>

        <h2
          className="font-light leading-tight tracking-tight mb-5"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(38px, 4vw, 56px)",
            letterSpacing: "-0.03em",
          }}
        >
          Let&apos;s build<br />
          something{" "}
          <em style={{ color: "var(--color-accent)" }}>real.</em>
        </h2>

        <p
          className="text-sm leading-relaxed mb-9 max-w-sm"
          style={{ color: "var(--color-muted)" }}
        >
          I&apos;m actively looking for software engineering, ML engineering, or full-stack development
          roles. If you&apos;re building something meaningful — or hiring for it — I&apos;d like to talk.
        </p>

        <a
          href="mailto:besingapiolo@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 font-semibold tracking-tight transition-colors duration-200"
          style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--color-txt)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-txt)")}
        >
          besingapiolo@gmail.com <span className="text-base">↗</span>
        </a>
      </div>

      {/* Right */}
      <div
        className="flex flex-col justify-between"
        style={{ padding: "72px 56px" }}
      >
        <div
          className="flex flex-col border rounded-sm overflow-hidden"
          style={{ borderColor: "var(--color-border)" }}
        >
          {links.map(({ label, sub, arrow, href }, i) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between border-b last:border-b-0 group transition-colors duration-200"
              style={{ padding: "18px 24px", borderColor: "var(--color-border)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-bg-card)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div>
                <div className="text-sm font-medium" style={{ color: "var(--color-txt)" }}>{label}</div>
                <div
                  className="text-xs mt-0.5"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}
                >
                  {sub}
                </div>
              </div>
              <span
                className="text-lg transition-all duration-200"
                style={{ color: "var(--color-border)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-border)")}
              >
                {arrow}
              </span>
            </a>
          ))}
        </div>

        <div
          className="mt-8 rounded-sm border"
          style={{ padding: "20px 24px", background: "var(--color-bg-card)", borderColor: "var(--color-border)" }}
        >
          <p
            className="text-xs uppercase tracking-widest mb-1.5"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}
          >
            Availability
          </p>
          <div className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--color-txt)" }}>
            <span className="w-2 h-2 rounded-full animate-breathe" style={{ background: "#3DAA6A" }} />
            Available for full-time roles — open to relocation
          </div>
        </div>
      </div>
    </section>
  );
}
