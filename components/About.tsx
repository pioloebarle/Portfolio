"use client";
import profile from "../assets/profile.jpg";
import Image from 'next/image';
export default function About() {
  const timeline = [
    { date: "2026", role: "B.S. Computer Engineering", org: "University of San Carlos · Cebu, PH", current: true },
    { date: "May 2026", role: "Mobile Developer Intern", org: "Focus Bear Pty Ltd", current: false },
    { date: "Dec 2025", role: "Senior Thesis — C.Scope.AI V2", org: "Automated Microplastics Imaging System", current: false },
    { date: "2025", role: "Research Collaborator", org: "Microplastic Research · Biology Dept. USC", current: false },
  ];

  const links = [
    { icon: "⌥", label: "github.com/pioloebarle", href: "https://github.com/pioloebarle" },
    { icon: "in", label: "linkedin.com/in/piolobesinga", href: "https://www.linkedin.com/in/piolobesinga/" },
    { icon: "✉", label: "besingapiolo@gmail.com", href: "mailto:besingapiolo@gmail.com" },
  ];

  return (
    <section
      id="about"
      className="grid border-b"
      style={{ gridTemplateColumns: "1fr 2.2fr", borderColor: "var(--color-border)" }}
    >
      {/* Left */}
      <div
        className="flex flex-col justify-between border-r"
        style={{ padding: "52px", borderColor: "var(--color-border)" }}
      >
        <div className="flex flex-row gap-6">
          <div
            className="rounded-full overflow-hidden shrink-0"
            style={{ width: 132, height: 132, borderColor: "var(--color-border)", aspectRatio: "1 / 1" }} 
          >
            <Image
              src={profile}
              alt="Profile Picture"
              quality={100}
              placeholder="blur"
              className="rounded-full object-cover"
              style={{
                width: "180%",
                height: "180%",
                objectPosition: "center 30%",
                marginTop: "-15%",
              }}
            />
          </div>
          <div className="flex flex-col gap-1 mt-7">
            <div
              className="text-2xl font-semibold tracking-tight mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Piolo Pascual E. Besinga
            </div>
            <div
              className="text-xs tracking-wider"
              style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
            >
              // Computer Engineer · ML &amp; CV · Web Developer
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {links.map(({ icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm transition-colors duration-200"
              style={{ color: "var(--color-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
            >
              <span
                className="w-7 h-7 flex items-center justify-center text-xs rounded border shrink-0"
                style={{ borderColor: "var(--color-border)" }}
              >
                {icon}
              </span>
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Right */}
      <div
        className="grid gap-40"
        style={{ padding: "56px", gridTemplateColumns: "1.2fr 1fr" }}
      >
        {/* Bio */}
        <div>
          <p
            className="text-xs uppercase tracking-widest mb-5"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}
          >
            About
          </p>
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
              I&apos;m a{" "}
              <strong className="font-medium" style={{ color: "var(--color-txt)" }}>
                Computer Engineering graduate from the University of San Carlos
              </strong>
              , where I specialized in Machine Learning, Computer Vision, and Full-Stack Web Development.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
              My senior thesis — a redesigned automated imaging system for microplastic detection — taught me
              that the most valuable engineering work lives at the boundary between{" "}
              <strong className="font-medium" style={{ color: "var(--color-txt)" }}>
                research-grade precision and real-world deployment constraints.
              </strong>{" "}
              I shipped hardware, software, and a machine learning pipeline as one cohesive system.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
              My collegiate projects reflect my versatility in software and hardware development, 
              while my recent internship as a Mobile App Developer at Focus Bear sharpened 
              my ability to deliver production-ready code. 
              Notable works include a Power Monitoring System (PIC/ESP32), a full-stack 
              Course Management System (Next.js/Laravel), and a mobile recipe book application (Dart/Firebase). 
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
              I&apos;m drawn to problems where engineering judgment matters as much as technical execution —
              where you have to decide <em>what</em> to build, not just <em>how</em> to build it.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <p
            className="text-xs uppercase tracking-widest mb-5"
            style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}
          >
            Experience &amp; Education
          </p>
          <div
            className="border-l-2 pl-5 flex flex-col"
            style={{ borderColor: "var(--color-border)" }}
          >
            {timeline.map(({ date, role, org, current }) => (
              <div key={role} className="relative pb-6 last:pb-0">
                <span
                  className="absolute rounded-full"
                  style={{
                    left: -24, top: 6,
                    width: 7, height: 7,
                    background: current ? "var(--color-accent)" : "var(--color-bg)",
                    border: `1.5px solid ${current ? "var(--color-accent)" : "var(--color-border)"}`,
                  }}
                />
                <div
                  className="text-xs mb-0.5"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
                >
                  {date}
                </div>
                <div
                  className="text-sm font-medium leading-snug mb-0.5"
                  style={{ color: "var(--color-txt)" }}
                >
                  {role}
                </div>
                <div className="text-xs" style={{ color: "var(--color-muted)" }}>{org}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
