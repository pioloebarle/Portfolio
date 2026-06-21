"use client";

const cols = [
  {
    label: "Machine Learning",
    items: ["PyTorch", "Detectron2", "Scikit-learn", "Optuna (HPO)", "Faster R-CNN", "Transfer Learning"],
  },
  {
    label: "Computer Vision",
    items: ["OpenCV", "Object Detection", "Image Segmentation", "COCO Datasets", "Microscopy Imaging", "Data Augmentation"],
  },
  {
    label: "Web & Mobile",
    items: ["Next.js · React", "TypeScript", "Laravel · PHP", "React Native", "Tailwind CSS", "MySQL · PostgreSQL"],
  },
  {
    label: "Hardware & Tools",
    items: ["Arduino · GRBL", "CAD · 3D Printing", "PyQt5", "Docker", "Git · GitHub", "Python · C++"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="grid border-b"
      style={{ gridTemplateColumns: "repeat(4, 1fr)", borderColor: "var(--color-border)" }}
    >
      {cols.map(({ label, items }, i) => (
        <div
          key={label}
          style={{
            padding: "44px 40px",
            borderRight: i < cols.length - 1 ? `1px solid var(--color-border)` : "none",
          }}
        >
          <p
            className="text-xs uppercase tracking-widest mb-5 pb-3.5 border-b"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--color-light)",
              borderColor: "var(--color-border)",
            }}
          >
            {label}
          </p>
          <ul className="flex flex-col gap-2.5">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm transition-colors duration-200 cursor-default"
                style={{ color: "var(--color-muted)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-txt)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
              >
                <span
                  className="w-1 h-1 rounded-full shrink-0"
                  style={{ background: "var(--color-border)" }}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
