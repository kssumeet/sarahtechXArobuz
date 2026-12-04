import { PageHero } from "./Prose";

/** Legal text imported verbatim from arobuz.com. Short lines are treated as headings. */
export function LegalPage({ title, text, source }: { title: string; text: string[]; source: string }) {
  const body = text.filter((t, i) => !(i === 0 && t.trim().toLowerCase() === title.toLowerCase()));
  return (
    <>
      <PageHero kicker="the small print" title={title} />
      <section data-theme="paper" className="pb-[var(--space-section)]">
        <div className="mx-auto max-w-[760px] space-y-4 px-[var(--grid-margin)] text-[1rem] leading-[1.75]">
          <p role="note" className="rounded-[var(--radius-md)] bg-[var(--color-butter-100)] p-4 text-[0.9375rem]">
            Draft — pending legal review before launch.{source ? "" : ""}
          </p>
          {body.map((t, i) =>
            t.length < 70 && !/[.:;]$/.test(t.trim()) ? (
              <h2 key={i} className="t-heading-m pt-6">
                {t}
              </h2>
            ) : (
              <p key={i} className="muted whitespace-pre-line">
                {t}
              </p>
            ),
          )}
        </div>
      </section>
    </>
  );
}
