"use client";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ProjectPage() {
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
                    Collegiate Project
                </span>
                <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>
                    University of San Carlos · April 2024
                </span>
            </div>

            <h1
                className="font-semibold leading-tight tracking-tight mb-6"
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)", letterSpacing: "-0.025em", maxWidth: 760 }}
            >
                  Jerango Warehouse Manager: A Full-Stack Warehouse Management System for Streamlined Logistics 
              </h1>

            <p className="text-base leading-relaxed mb-10" style={{ color: "var(--color-muted)", maxWidth: 680 }}>
                Developed a full-stack Warehouse Management System to streamline and automate complex logistical operations. 
                The application architecture consists of a responsive React.js interface for seamless task execution and a robust 
                Node.js server for handling business logic. Data integrity is maintained via Firebase, which powers the system’s core
                functionality: real-time inventory monitoring, automated threshold-based stock alerts, and an advanced reporting engine
                that generates performance analytics to maximize operational efficiency.
            </p>
        </div>
        {/* Body — 2 col */}
        <div className="grid border-b" style={{ gridTemplateColumns: "2fr 1fr", borderColor: "var(--color-border)" }}>
            {/* Main content */}
            <div className="px-14 py-12 border-r" style={{ padding: "56px", borderColor: "var(--color-border)" }}>
                {[
                    {
                        heading: "Overview",
                        body: "JeRango Warehouse Manager is an Inventory Software Management System (ISMS) built for CPE 2201, designed for warehouse managers to track dry goods and products. The system centralizes inventory operations, from cataloging items and logging orders to monitoring stock levels and flagging expiring products, into a single, manager-facing web application.",
                    },
                    {
                        heading: "Features & Functionality",
                        body: `After authenticating through the login interface, the manager lands on the product database screen, the core of the system. The product catalog displays all items with searchable and sortable fields including serial number, product name, supplier, price, and expiration date. The order log tracks supplier orders chronologically, showing supplier name, ordered items, quantities, request date, and arrival date. Order status is updated via dropdown, and marking an order as "arrived" automatically accounts for the items in the product database. When inventory capacity is exceeded, excess stock is routed to a separate overflow inventory accessible from the order log screen. Upon login, a pop-up analysis report greets the manager with a snapshot of low-stock items, expiring products, and overall inventory count. A data backup and recovery system is also in place to prevent information loss.`
                    },
                    {
                        heading: "Technical Implementation",
                        body: "The frontend is built with HTML and CSS following a neomorphic design convention. PHP handles server-side logic and bridges the frontend forms to the MySQL database. Firebase was also integrated as part of the data layer. The system is designed as a standalone desktop web application scoped for city-wide warehouse scale, with a single user role — the manager."
                    },
                    {
                        heading: "Reflection",
                        body: "This was a group project of four and one of the earlier systems I worked on at USC. The scope was intentionally limited to a single user role and local deployment — maintenance was handed over to the client after submission. Given more time and experience, I'd rebuild the backend with a proper REST API and add role-based access control for larger teams. Real-time inventory tracking via hardware integration was also identified as a future improvement in the original SRS."
                    },
                ].map(({ heading, body }) => (
                    <div key ={heading} className="mb-10">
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
                            { name: "Piolo Pascual E. Besinga", role: "Backend Developer" },
                            { name: "Ivor Louisetyne Canque", role: "Frontend Developer" },
                            { name: "Cyril Andre B. Durango", role: "Backend Developer" },
                            { name: "Jehu Lyndon Ruiz", role: "Front-end Developer" },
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
                        {["React.js", "PHP", "MySQL", "Firebase"].map(t => (
                        <span key={t} className="text-xs px-2 py-1 rounded-sm border" style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)", borderColor: "var(--color-border)" }}>{t}</span>
                        ))}
                    </div>
                </div>

                {/* Links */}
                <div>
                    <p className="text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Links</p>
                    <div className="flex flex-col gap-2">
                        {[
                        { label: "GitHub Repository", href: "https://github.com/pioloebarle/Jerango-Warehouse-Manager", arrow: "↗" },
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
            <Link href="/projects/course-mgmt" className="text-sm transition-colors duration-200" style={{ color: "var(--color-muted)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--color-txt)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted)")}
            >
            Back: Course Management System ←
            </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
