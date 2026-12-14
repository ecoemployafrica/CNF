import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "light" | "ghost-light";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border-2 border-primary bg-background text-primary hover:bg-primary hover:text-primary-foreground",
  light: "bg-background text-ink hover:bg-muted",
  "ghost-light": "border-2 border-ink-foreground/40 text-ink-foreground hover:border-ink-foreground hover:bg-ink-foreground/10",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60";

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function DiamondMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-grid size-3.5 rotate-45 grid-cols-2 gap-px ${className}`}>
      <span className="bg-current" />
      <span className="bg-current" />
      <span className="bg-current" />
      <span className="bg-current" />
    </span>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${
        light ? "text-ink-foreground/80" : "text-primary"
      }`}
    >
      <DiamondMark />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${center ? "mx-auto items-center text-center" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={`font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-balance md:text-4xl ${
          light ? "text-ink-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`leading-relaxed text-pretty ${light ? "text-ink-foreground/75" : "text-muted-foreground"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-20 md:py-28">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="rise max-w-3xl font-[family-name:var(--font-heading)] text-4xl font-extrabold leading-tight text-balance md:text-6xl">
          {title}
        </h1>
        <p className="rise max-w-2xl leading-relaxed text-ink-foreground/75 text-pretty [animation-delay:120ms]">
          {description}
        </p>
      </div>
    </section>
  );
}
