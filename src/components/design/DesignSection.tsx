import { ReactNode } from 'react';

interface DesignSectionProps {
  /** Section number for the editorial eyebrow (e.g., '01'). */
  number: string;
  /** Section title. */
  title: string;
  /** Optional description shown below the title. */
  description?: ReactNode;
  /** Section children. */
  children: ReactNode;
  /** Optional id for anchor linking. */
  id?: string;
}

/**
 * Editorial section wrapper matching the site's visual language.
 * Uses the gold accent sparingly: one eyebrow, one hairline divider.
 */
export function DesignSection({
  number,
  title,
  description,
  children,
  id,
}: DesignSectionProps) {
  return (
    <section id={id} className="border-t border-white/5 pt-16 first:border-none first:pt-0">
      <header className="mb-10">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-primary">
          {number}
        </p>
        <h2 className="mt-3 font-serif font-light text-3xl md:text-4xl leading-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-text-muted leading-relaxed">
            {description}
          </p>
        )}
        <div className="mt-6 w-20 h-px bg-primary/50" aria-hidden="true" />
      </header>
      <div>{children}</div>
    </section>
  );
}