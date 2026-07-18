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
                    University of San Carlos · April 2025
                </span>
            </div>

            <h1
                className="font-semibold leading-tight tracking-tight mb-6"
                style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)", letterSpacing: "-0.025em", maxWidth: 760 }}
            >
                  Course Management System 
              </h1>

            <p className="text-base leading-relaxed mb-10" style={{ color: "var(--color-muted)", maxWidth: 680 }}>
                Developed a robust, web-based Course Management System using a Next.js frontend and 
                Laravel backend, designed to streamline administrative workflows for academic faculty. 
                This platform facilitates efficient oversight of handled and enrolled courses through 
                a secure, high-performance interface. Key features include real-time data management, 
                and a fully responsive design that ensures seamless functionality across all devices, 
                effectively replacing manual tracking with a centralized, automated solution.
            </p>
        </div>
        {/* Body — 2 col */}
        <div className="grid border-b" style={{ gridTemplateColumns: "2fr 1fr", borderColor: "var(--color-border)" }}>
            {/* Main content */}
            <div className="px-14 py-12 border-r" style={{ padding: "56px", borderColor: "var(--color-border)" }}>
                {[
                    {
                        heading: "Overview",
                        body: "Course Management System is an instructor-facing web application that streamlines class list management. Built as a full-stack project using Next.js and Laravel, it gives instructors a centralized place to upload, manage, and track their assigned course rosters, without touching spreadsheets manually after the initial import.",
                    },
                    {
                        heading: "Features & Functionality",
                        body: `Instructors log in and land on a dashboard showing their assigned course cards. Clicking a course opens the full class list for that section. Rosters are imported via CSV upload, making initial population fast. From there, instructors can add late enrollees manually, edit student names, and delete students who have dropped the course. An activity log tracks every action taken; uploads, additions, edits, and deletions, giving instructors a clear audit trail of changes made over time. Access is scoped per instructor, meaning each user only sees the courses assigned to them and can only upload CSVs corresponding to those courses.`
                    },
                    {
                        heading: "Technical Implementation",
                        body: "The frontend is built with Next.js, handling routing and UI. The backend is a Laravel REST API managing authentication, course-instructor assignment, CSV parsing, and student CRUD operations. MySQL serves as the database. The separation of frontend and backend means the two layers communicate via API calls, with Laravel enforcing the access control logic server-side."
                    },
                    {
                        heading: "Reflection",
                        body: "This project was my first time working with Laravel as a backend framework. Wiring it together with Next.js — handling auth tokens, scoping data per instructor, and parsing CSV uploads correctly, was the most involved part. Next.js was already familiar territory, but learning Laravel's routing, and API structure added a meaningful new layer to the stack. Given more time, I'd add bulk edit support and export functionality so instructors could pull updated rosters back out as CSV after making changes."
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
                            { name: "Piolo Pascual E. Besinga", role: "Full-Stack Developer" },
                            { name: "Bea Belle Therese B. Caños", role: "Full-Stack Developer" },
                            { name: "May G. Ochia", role: "Full-Stack Developer" },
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
                        {["Next.js", "Laravel", "MySQL"].map(t => (
                        <span key={t} className="text-xs px-2 py-1 rounded-sm border" style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)", borderColor: "var(--color-border)" }}>{t}</span>
                        ))}
                    </div>
                </div>

                {/* Links */}
                <div>
                    <p className="text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}>Links</p>
                    <div className="flex flex-col gap-2">
                        {[
                        { label: "GitHub Repository", href: "https://github.com/pioloebarle/Course-Management-System", arrow: "↗" },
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
            <Link href="/projects/jerango" className="text-sm transition-colors duration-200" style={{ color: "var(--color-muted)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--color-txt)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted)")}
            >
            Next: Jerango Warehouse Manager →
            </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
