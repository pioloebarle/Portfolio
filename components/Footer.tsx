"use client";
import Image from 'next/image';
import logo from '../assets/logo.png';
export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between border-t p-8"
      style={{  borderColor: "var(--color-border)" }}
    >
      <div className="flex items-center gap-5">
        <Image
          src={logo}
          alt="Logo"
          width={45}
          height={45}
          placeholder="blur"
          className="rounded-full"
        />
        <div
          className="text-xs"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-light)" }}
        >
          Computer Engineer · USC · 2026
        </div>
      </div>

      <div className="flex gap-6">
        {[
          { label: "GitHub", href: "https://github.com/pioloebarle" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/piolobesinga/" },
          { label: "Resume", href: "/Piolo-Pascual-E.-Besinga-Resume.pdf" },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors duration-200"
            style={{ color: "var(--color-muted)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
