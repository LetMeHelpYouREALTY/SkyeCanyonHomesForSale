import { siteConfig } from '@/config/site.config';

export type AeoLeadAnswerPage = keyof typeof siteConfig.hyperlocal.leadAnswers;

interface AeoLeadAnswerProps {
  page: AeoLeadAnswerPage;
  heading?: string;
  className?: string;
}

/**
 * Answer-first AEO block: one direct lead answer for AI citation and scanners.
 * Soft claims only; Skye Canyon / 89166 uniqueness via siteConfig.hyperlocal.
 */
export default function AeoLeadAnswer({
  page,
  heading = 'Quick answer',
  className = '',
}: AeoLeadAnswerProps) {
  const answer = siteConfig.hyperlocal.leadAnswers[page];
  const { entity, zip, proofs } = siteConfig.hyperlocal;

  return (
    <section
      className={`py-10 bg-slate-50 border-y border-slate-100 ${className}`.trim()}
      aria-labelledby={`aeo-lead-${page}`}
      data-aeo-lead={page}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
          {entity} · Las Vegas NV {zip}
        </p>
        <h2 id={`aeo-lead-${page}`} className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
          {heading}
        </h2>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">{answer}</p>
        <ul className="space-y-2 text-sm text-slate-600">
          {proofs.slice(0, 3).map((proof) => (
            <li key={proof} className="flex gap-2">
              <span className="text-slate-400 select-none" aria-hidden>
                ·
              </span>
              <span>{proof}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
