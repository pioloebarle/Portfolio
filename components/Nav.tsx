"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from 'next/image';
import logo from '../assets/logo.png';

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const handler = () => {
      const sections = ["work", "about", "skills", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          return;
        }
      }
      setActive("");
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className="sticky top-0 z-50 w-full flex items-center p-8 justify-between h-16 border-b"
      style={{
        background: "rgba(246,243,237,0.92)",
        backdropFilter: "blur(16px)",
        borderColor: "var(--color-border)",
        
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        className="text-xl font-bold tracking-tight"
        style={{ fontFamily: "var(--font-display)" }}
      >
        <Image
          src={logo}
          alt="Logo"
          width={45}
          height={45}
          placeholder = "blur"
          className = "rounded-full"
        />
      </Link>

      {/* Links */}
      <ul className="hidden md:flex gap-9 list-none">
        {links.map(({ href, label }) => {
          const id = href.replace("#", "");
          const isActive = active === id;
          return (
            <li key={href}>
              <a
                href={href}
                className="text-sm relative transition-colors duration-200"
                style={{
                  color: isActive ? "var(--color-txt)" : "var(--color-muted)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {label}
                <span
                  className="absolute -bottom-0.5 left-0 h-px transition-all duration-300"
                  style={{
                    width: isActive ? "100%" : "0",
                    background: "var(--color-accent)",
                  }}
                />
              </a>
            </li>
          );
        })}
      </ul>

      {/* Badge */}
      <div
        className="hidden md:flex items-center gap-2 text-xs px-4 py-1.5 rounded-full border"
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--color-muted)",
          borderColor: "var(--color-border)",
          letterSpacing: "0.06em",
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-breathe"
          style={{ background: "#3DAA6A" }}
        />
        Open to roles · 2026
      </div>
    </nav>
  );
}
