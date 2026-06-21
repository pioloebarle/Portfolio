import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Piolo Pascual E. Besinga — Computer Engineer",
  description:
    "Computer Engineering graduate from the University of San Carlos specializing in Machine Learning, Computer Vision, and Full-Stack Web Development.",
  openGraph: {
    title: "Piolo Pascual E. Besinga — Computer Engineer",
    description:
      "ML · Computer Vision · Next.js · Laravel · USC Class of 2025",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
