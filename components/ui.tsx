import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 font-ui text-[13px] font-medium uppercase tracking-[0.28em] ${
        center ? "justify-center" : ""
      } ${light ? "text-saffron" : "text-saffron-ink"}`}
    >
      <span aria-hidden className="h-px w-8 bg-saffron" />
      {children}
      {center && <span aria-hidden className="h-px w-8 bg-saffron" />}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
  as: Tag = "h2",
  className = "max-w-2xl",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={`${className} ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light} center={center}>{eyebrow}</Eyebrow>}
      <Tag
        className={`${eyebrow ? "mt-4" : ""} text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold tracking-[-0.01em] ${light ? "!text-white" : ""}`}
      >
        {title}
      </Tag>
      {intro && <div className={`mt-5 text-[17px] ${light ? "text-white/75" : "text-text/80"}`}>{intro}</div>}
    </div>
  );
}

const variants = {
  primary: "bg-saffron text-night hover:bg-[#ffb81f] shadow-[0_8px_24px_-10px_rgba(251,168,0,0.7)]",
  dark: "bg-night text-white hover:bg-night-2",
  outline: "border border-night/25 text-night hover:border-night hover:bg-night hover:text-white",
  ghostLight: "border border-white/50 text-white hover:bg-white hover:text-night",
} as const;

type ButtonProps = { variant?: keyof typeof variants; className?: string; children: ReactNode };

const base =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-7 font-ui text-[14px] font-medium uppercase tracking-[0.14em] transition-colors duration-200";

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  href,
  external,
  ...rest
}: ButtonProps & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href">) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant = "primary", className = "", children, ...rest }: ButtonProps & ComponentProps<"button">) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
