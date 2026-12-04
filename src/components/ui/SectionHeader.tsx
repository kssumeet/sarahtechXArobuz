import type { ReactNode } from "react";

/**
 * Editorial section opener: index in the signal rail column, label, statement.
 * Uses the named `statement` composition (VISUAL_IDENTITY §5.3).
 */
export function SectionHeader({
  index,
  label,
  title,
  intro,
  id,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id: string;
}) {
  return (
    <header className="container-grid gap-y-4">
      <p className="hand col-span-full flex items-center gap-2 text-[var(--signal)]" data-reveal="rise">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--color-clay-400)]" />
        {index && <span className="tabular sr-only">{index}</span>}
        <span>{label}</span>
      </p>
      <h2 id={id} className="t-display-l col-span-full md:col-span-8" data-reveal="split">
        {title}
      </h2>
      {intro && (
        <div
          className="t-body-l muted measure-lead col-span-full md:col-span-6"
          data-reveal="rise"
        >
          {intro}
        </div>
      )}
    </header>
  );
}
