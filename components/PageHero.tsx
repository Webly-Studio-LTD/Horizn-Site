import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}

/** Compact hero for interior pages — clears the fixed SiteNav. */
export default function PageHero({ eyebrow, title, subtitle, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-bg pt-32 pb-12 sm:pt-40 sm:pb-16">
      <div className="grid-bg" aria-hidden />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,107,0,0.14), transparent 65%)" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="display text-[clamp(2.25rem,6vw,4rem)] tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-xl text-base text-text-muted sm:text-lg">{subtitle}</p>
        )}
        {children && <div className="mt-8 flex justify-center">{children}</div>}
      </div>
    </section>
  );
}
