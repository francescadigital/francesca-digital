import Link from "@/components/layout/route-link";
import type { ReactNode } from "react";

const paths = {
  arrow: "M4 20 20 4M5 4h15v15",
  right: "M3 12H21M13 4l8 8-8 8",
  left: "M21 12H3m8 8-8-8 8-8",
  plus: "M3 12h18M12 3v18",
  menu: "M2 8h20M2 16h20",
  moon: "M20.8 14A9 9 0 0110 3a9.2 9.2 0 1010.8 11Z",
  sun: "M12 1v3",
  snow: "M12 12V1M9 3.5l3 3 3-3",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  const count = name === "sun" ? 8 : name === "snow" ? 6 : 1;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "sun" && <circle cx="12" cy="12" r="4.4" />}
      {Array.from({ length: count }, (_, i) => (
        <path
          key={i}
          d={paths[name]}
          transform={`rotate(${(i * 360) / count} 12 12)`}
        />
      ))}
    </svg>
  );
}
export function Mark({ beams = true }: { beams?: boolean }) {
  return (
    <svg
      className="mark"
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="currentColor"
    >
      {beams && <path d="M1 6 17 12v4L1 22ZM47 6 31 12v4l16 6Z" />}
      <path d="M16 9 24 2l8 7ZM20 12h8v5h-8ZM16 20h16v3h-2l4 22H14l4-22h-2Z" />
    </svg>
  );
}
export function Garland({ count = 18 }: { count?: number }) {
  return (
    <div className="festoon" aria-hidden="true">
      <svg preserveAspectRatio="none" viewBox="0 0 1200 50" fill="none">
        <path
          d="M0 1 Q150 65 300 1 Q450 65 600 1 Q750 65 900 1 Q1050 65 1200 1"
          stroke="#938873"
        />
      </svg>
      {Array.from({ length: count * 2 }, (_, i) => {
        const u = (i + 0.5) / (count * 2),
          v = (u * 4) % 1;
        return (
          <i
            key={i}
            style={{ left: `${u * 100}%`, top: `${v * (1 - v) * 256}%` }}
          />
        );
      })}
    </div>
  );
}
type Content = { children: ReactNode };
export function Action({
  href,
  children,
  className = "btn",
}: Content & { href: string; className?: string }) {
  return (
    <Link className={className} href={href}>
      {children}
      <Icon name="arrow" />
    </Link>
  );
}
export function Label({ children }: Content) {
  return <div className="label">{children}</div>;
}
type Heading = { label: string; title: ReactNode };
export function SectionTitle({
  label,
  title,
  children,
}: Heading & Partial<Content>) {
  return (
    <div className="tit">
      <Label>{label}</Label>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
export function BeaconScene() {
  return (
    <div className="beacon-scene" aria-hidden="true">
      <div className="beacon-scene__model" />
    </div>
  );
}
export function InnerHead({
  label,
  title,
  description,
}: Heading & { description: string }) {
  return (
    <section className="inner">
      <BeaconScene />
      <Label>{label}</Label>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
