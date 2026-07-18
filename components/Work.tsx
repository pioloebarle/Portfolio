"use client";
import Link from "next/link";
import { useState } from "react";

const projects = [
  {
    id: "cscope-v2",
    featured: true,
    tags: ["ml", "hardware"],
    type: "Senior Thesis · Computer Vision · Embedded Systems · USC",
    title: "C.Scope.AI V2 — Automated Microplastics Imaging System",
    desc: "Complete redesign of hardware, software, and ML pipeline. H-Bot XY platform (42% smaller), localized monolithic software architecture (–1.5 GB memory, 11.71% faster), and a 6-stage local retraining pipeline with Optuna HPO — improving model generalization by 3.6% AP on unseen microplastic data.",
    outcome: "42% smaller · 11.71% faster · ₱8,934 unit cost",
    stack: ["PyTorch", "Detectron2", "OpenCV", "PyQt5", "Optuna", "GRBL", "Arduino"],
    metrics: [{ num: "42%", label: "Smaller footprint" }, { num: "11.7%", label: "Detection speedup" }, { num: "1.5GB", label: "Memory Saved" }],
    year: "2025",
    href: "/projects/cscope-v2",
  },
  {
    id: "web-projects",
    tags: ["web"],
    collapse: false,
    type: "Full-Stack Web · Mobile Development",
    title: "Full-Stack & Mobile Projects",
    desc: "Built and shipped full-stack web and mobile applications using Next.js, Laravel, and React Native, Dart Language — covering REST API design, relational database modeling, and front-end implementation. Projects ranged from internal tooling to client-facing applications.",
    outcome: "Next.js · Laravel · React Native · MySQL · Dart · Firebase",
    stack: ["Next.js", "Laravel", "React Native", "TypeScript", "MySQL", "Dart", "Firebase"],
    year: "2025-2024",
    href: "/projects/web-projects",
  },
];

const fullStackProjects = [
  { id: "mamas-recipe", 
    title: "Mama's Recipe Book", 
    type: "Mobile App", 
    // desc: "The mobile recipe application is a cross-platform tool built with Flutter and Dart that allows users to seamlessly manage their personal culinary collection. Featuring a secure Firebase backend for authentication and data storage, the app enables users to curate and categorize recipes, attach menu photos, and export entries as PDFs, all through a streamlined, user-friendly interface.",
    desc: "A mobile-based recipe book that lets the users curate and manage personal recipes. Developed using Flutter framework and Dart language, and Firebase for data storage.",
    outcome: "Flutter Framework · Dart · Firebase",
    stack: ["Dart", "Firebase"],
    year: "2025",
    href: "/projects/mamas-recipe",
  },
  { id: "course-mgmt", 
    title: "Course Management System", 
    type: "Full-Stack Web", 
    // desc: "Developed a robust, web-based Course Management System using a Next.js frontend and Laravel backend, designed to streamline administrative workflows for academic faculty. This platform facilitates efficient oversight of handled and enrolled courses through a secure, high-performance interface. Key features include real-time data management, role-based access control, and a fully responsive design that ensures seamless functionality across all devices, effectively replacing manual tracking with a centralized, automated solution.",
    desc: "A full-stack web Course Management System using Next.js and Laravel, enabling academic faculty to efficiently oversee handled and enrolled courses through a responsive, and secure interface.",
    outcome: "Next.js · Laravel · MySQL",
    stack: ["Next.js", "Laravel", "MySQL"],
    year: "2025",
    href: "/projects/course-mgmt",
  },
  { id: "jerango", 
    title: "Jerango Warehouse Manager", 
    type: "Full-Stack Web", 
    // desc: "Developed a full-stack Warehouse Management System to streamline and automate complex logistical operations. The application architecture consists of a responsive React.js interface for seamless task execution and a robust Node.js server for handling business logic. Data integrity is maintained via Firebase, which powers the system’s core functionality: real-time inventory monitoring, automated threshold-based stock alerts, and an advanced reporting engine that generates performance analytics to maximize operational efficiency.",
    desc: "A stand-alone application made utilizing React.js for the frontend, Node.js for the backend, and Firebase for data storage and management. It controls and optimizes every aspect of daily warehouse operations. It tracks the inventory and notify stock levels, and generates reports and analytics.",
    outcome: "React.js · Node.js · Firebase",
    stack: ["React.js", "Node.js", "Firebase"],
    year: "2024",
    href: "/projects/jerango",
  },
]

const filters = [
  { key: "all", label: "All" },
  { key: "ml", label: "ML / CV" },
  { key: "web", label: "Web" },
  { key: "hardware", label: "Hardware" },
];

export default function Work() {
  const [active, setActive] = useState("all");
  const [collapsibleSection, setCollapsibleSection] = useState<string | null>("web-projects");

  const visible = projects.filter(
    (p) => active === "all" || p.tags.includes(active)
  );

  return (
    <section id="work" className="px-14 py-18 border-b" style={{ padding: "72px 56px 80px", borderColor: "var(--color-border)" }}>
      {/* Header */}
      <div className="flex justify-between items-end mb-12 pb-5 border-b" style={{ borderColor: "var(--color-border)" }}>
        <div>
          <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Portfolio</p>
          <h2 className="text-4xl font-semibold tracking-tight" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}>Selected Work</h2>
        </div>
        <div className="flex">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className="text-xs uppercase tracking-wider px-4 py-2 border -ml-px transition-all duration-150 first:rounded-l-sm last:rounded-r-sm cursor-pointer"
              style={{
                fontFamily: "var(--font-mono)",
                background: active === key ? "var(--color-txt)" : "transparent",
                color: active === key ? "var(--color-bg)" : "var(--color-muted)",
                borderColor: active === key ? "var(--color-txt)" : "var(--color-border)",
                position: "relative",
                zIndex: active === key ? 1 : 0,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Project list */}
      <div className="flex flex-col border rounded-sm overflow-hidden" style={{ gap: 1, background: "var(--color-border)", border: `1px solid var(--color-border)` }}>
        {visible.map((p) =>
          p.featured ? (
            /* Featured dark row */
            <div
              key={p.id}
              className="group relative cursor-pointer transition-colors duration-200"
              style={{ background: "var(--color-bg-dark)", color: "#F6F3ED" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--color-bg-dark2)")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--color-bg-dark)")}
            >
              {/* left accent bar */}
              <div
                className="absolute left-0 top-0 w-0.5 h-full origin-center transition-transform duration-300 scale-y-0 group-hover:scale-y-100"
                style={{ background: "var(--color-accent)" }}
              />
              <div className="p-8 grid gap-12" style={{ gridTemplateColumns: "1.6fr 1fr" }}>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}>{p.type}</p>
                  <h3 className="text-2xl font-semibold leading-snug mb-3" style={{ fontFamily: "var(--font-display)", color: "#F6F3ED", letterSpacing: "-0.02em" }}>{p.title}</h3>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(246,243,237,0.55)" }}>{p.desc}</p>
                  <div className="flex gap-1.5 flex-wrap">
                    {p.stack.map(t => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-sm border" style={{ fontFamily: "var(--font-mono)", color: "rgba(246,243,237,0.45)", borderColor: "rgba(255,255,255,0.1)" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-5 pt-7">
                  <div className="flex gap-8">
                    {p.metrics?.map(({ num, label }) => (
                      <div key={label}>
                        <div className="font-bold leading-none" style={{ fontFamily: "var(--font-display)", fontSize: 34, color: "#F6F3ED" }}>{num}</div>
                        <div className="text-xs uppercase tracking-widest mt-1" style={{ fontFamily: "var(--font-mono)", color: "rgba(246,243,237,0.35)" }}>{label}</div>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider px-4 py-2.5 rounded-sm border w-fit transition-all duration-200"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)", borderColor: "rgba(184,58,18,0.35)" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "var(--color-accent)"; e.currentTarget.style.color = "#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--color-accent)"; }}
                  >
                    Case study ↗
                  </Link>
                </div>
              </div>
            </div>
          ) : p.id === "web-projects" ? (
            /* Accordion header + children */
            <div key={p.id}>
              {/* Accordion header - clickable */}
              <div
                className="group relative grid transition-colors duration-200 cursor-pointer"
                style={{ gridTemplateColumns: "2.8fr 1.5fr 0.8fr", background: "var(--color-bg)" }}
                onClick={() => setCollapsibleSection(
                  collapsibleSection === "web-projects" ? null : "web-projects"
                )}
                onMouseEnter={e => (e.currentTarget.style.background = "var(--color-bg-card)")}
                onMouseLeave={e => (e.currentTarget.style.background = "var(--color-bg)")}
              >
                <div
                  className="absolute left-0 top-0 w-0.5 h-full origin-center transition-transform duration-300 scale-y-0 group-hover:scale-y-100"
                  style={{ background: "var(--color-accent)" }}
                />
                <div className="p-8 border-r" style={{ borderColor: "var(--color-border)" }}>
                  <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{p.type}</p>
                  <h3 className="text-xl font-semibold leading-snug mb-2 flex items-center gap-2" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>
                    {p.title}
                    <span style={{ fontSize: 14, transition: "transform 0.3s", transform: collapsibleSection === "web-projects" ? "rotate(90deg)" : "rotate(0deg)" }}>▶</span>
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>{p.desc}</p>
                </div>
                <div className="p-8 border-r flex flex-col justify-between" style={{ borderColor: "var(--color-border)" }}>
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1.5" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Outcome</p>
                    <p className="text-sm font-medium leading-snug" style={{ color: "var(--color-txt)" }}>{p.outcome}</p>
                  </div>
                  <div className="flex gap-1.5 flex-wrap mt-4">
                    {p.stack.map(t => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-sm border" style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)", borderColor: "var(--color-border)" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-between items-end">
                  <span style={{ color: "var(--color-border)" }}></span>
                  <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{p.year}</span>
                </div>
              </div>

              {/* Expanded children */}
              {collapsibleSection === "web-projects" && fullStackProjects.map((child) => (
                <Link
                  key={child.id}
                  href={child.href}
                  className="group relative grid transition-colors duration-200"
                  style={{ gridTemplateColumns: "2.8fr 1.5fr 0.8fr", background: "var(--color-bg)", borderTop: `1px solid var(--color-border)` }}
                  onMouseEnter={e => (e.currentTarget.style.background = "var(--color-bg-card)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "var(--color-bg)")}
                >
                  <div
                    className="absolute left-0 top-0 w-0.5 h-full origin-center transition-transform duration-300 scale-y-0 group-hover:scale-y-100"
                    style={{ background: "var(--color-accent)" }}
                  />
                  <div className="p-8 border-r" style={{ borderColor: "var(--color-border)" }}>
                    <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{child.type}</p>
                    <h3 className="text-xl font-semibold leading-snug mb-2" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>{child.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>{child.desc}</p>
                  </div>
                  <div className="p-8 border-r flex flex-col justify-between" style={{ borderColor: "var(--color-border)" }}>
                    <div>
                      <p className="text-xs uppercase tracking-widest mb-1.5" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Outcome</p>
                      <p className="text-sm font-medium leading-snug" style={{ color: "var(--color-txt)" }}>{child.outcome}</p>
                    </div>
                    <div className="flex gap-1.5 flex-wrap mt-4">
                      {child.stack.map(t => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-sm border" style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)", borderColor: "var(--color-border)" }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="p-8 flex flex-col justify-between items-end">
                    <span
                      className="text-xl transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: "var(--color-border)" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "var(--color-accent)")}
                      onMouseLeave={e => (e.currentTarget.style.color = "var(--color-border)")}
                    >
                      ↗
                    </span>
                    <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{child.year}</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            /* Regular row - other non-featured projects */
            <Link
              key={p.id}
              href={p.href}
              className="group relative grid transition-colors duration-200"
              style={{ gridTemplateColumns: "2.8fr 1.5fr 0.8fr", background: "var(--color-bg)" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--color-bg-card)")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--color-bg)")}
            >
              <div
                className="absolute left-0 top-0 w-0.5 h-full origin-center transition-transform duration-300 scale-y-0 group-hover:scale-y-100"
                style={{ background: "var(--color-accent)" }}
              />
              <div className="p-8 border-r" style={{ borderColor: "var(--color-border)" }}>
                <p className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{p.type}</p>
                <h3 className="text-xl font-semibold leading-snug mb-2" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>{p.desc}</p>
              </div>
              <div className="p-8 border-r flex flex-col justify-between" style={{ borderColor: "var(--color-border)" }}>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1.5" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Outcome</p>
                  <p className="text-sm font-medium leading-snug" style={{ color: "var(--color-txt)" }}>{p.outcome}</p>
                </div>
                <div className="flex gap-1.5 flex-wrap mt-4">
                  {p.stack.map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-sm border" style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)", borderColor: "var(--color-border)" }}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="p-8 flex flex-col justify-between items-end">
                <span
                  className="text-xl transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "var(--color-border)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--color-accent)")}
                >
                  ↗
                </span>
                <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>{p.year}</span>
              </div>
            </Link>
          )
        )}
      </div>
    </section>
  );
}
