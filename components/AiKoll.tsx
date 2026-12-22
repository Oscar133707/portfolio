import React from 'react';
import { ArrowRight, ClipboardCheck } from 'lucide-react';
import Reveal from './Reveal';
import { useSceneInView } from './useSceneInView';
import { useLang, auditHref } from '../i18n';

// Stagger index for the CSS micro-scene (read as var(--i) in index.css)
const stagger = (i: number) => ({ '--i': i } as React.CSSProperties);

// Mirrors the real form at /ai-koll/ (public/ai-koll/index.html) — keep the
// question texts in sync if the form changes.
const q1Options = {
  sv: ['ChatGPT', 'Gemini (Google)', 'Claude Pro (betald)', 'Microsoft Copilot', 'Ingen än'],
  en: ['ChatGPT', 'Gemini (Google)', 'Claude Pro (paid)', 'Microsoft Copilot', 'None yet'],
};
const q1Selected = new Set([0, 2]); // indexes of the tapped options


/* ---- Micro-scene: two form steps stacked, answers filling in ------------- */

const KollScene: React.FC = () => {
  const [ref, visible, paused] = useSceneInView<HTMLDivElement>();
  const { lang, tr } = useLang();
  let selectedIndex = 0;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative mx-auto h-[330px] w-full max-w-[460px] sm:h-[360px] ${visible ? 'is-visible' : ''} ${paused ? 'scen-paus' : ''}`}
    >
      {/* Back card: question 1, options get tapped */}
      <div className="absolute left-0 top-0 w-[80%] -rotate-[4deg] rounded-2xl border border-linje bg-yta p-4 shadow-upphojd sm:p-5">
        <p className="text-[11px] font-medium text-dump-svag tabular-nums">{tr('Fråga 1 av 11', 'Question 1 of 11')}</p>
        <p className="mt-2 font-display text-[15px] font-bold leading-snug text-fg sm:text-base">
          {tr('Vilken', 'Which')} <span className="text-accent-ljus">AI</span> {tr('använder du?', 'do you use?')}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {q1Options[lang].map((option, i) => {
            const selected = q1Selected.has(i);
            const style = selected ? stagger(selectedIndex++) : undefined;
            return (
              <span
                key={option}
                style={style}
                className={`rounded-lg border border-linje bg-yta-hog px-2.5 py-1.5 text-[11px] text-fg ${selected ? 'koll-val' : ''}`}
              >
                {option}
              </span>
            );
          })}
        </div>
      </div>

      {/* Front card: question 7, the answer types itself */}
      <div className="absolute bottom-0 right-0 w-[86%] rotate-[2deg] rounded-2xl border border-linje bg-yta-hog p-4 shadow-svavande sm:p-5">
        <div className="flex items-center gap-3">
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-bas-djup">
            <span className="koll-fyll absolute inset-y-0 left-0 w-full rounded-full bg-accent" />
          </span>
          <span className="text-[11px] font-medium text-dump-svag tabular-nums">{tr('Fråga 7 av 11', 'Question 7 of 11')}</span>
        </div>
        <p className="mt-4 font-display text-base font-bold leading-snug text-fg sm:text-lg">
          {tr('Vilken uppgift skulle du helst', 'Which task would you most like to')}{' '}
          <span className="text-accent-ljus">{tr('slippa', 'stop')}</span> {tr('göra själv?', 'doing yourself?')}
        </p>
        <div className="mt-3 rounded-xl border border-accent/60 bg-bas px-3 py-2.5 text-[13px] text-fg shadow-[0_0_0_3px_rgb(39_96_241/0.15)]">
          <span key={lang} className="koll-skriv">{tr('Svara på offertförfrågningar', 'Answering quote requests')}</span>
          <span className="koll-markor ml-px inline-block h-[1.05em] w-px translate-y-[2px] bg-fg" />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="inline-flex h-8 items-center rounded-full bg-accent px-4 text-[12px] font-semibold text-white">
            {tr('Nästa', 'Next')}
          </span>
          <span className="text-[11px] text-dump-svag">{tr('← Tillbaka', '← Back')}</span>
        </div>
      </div>
    </div>
  );
};

/* ---- Section --------------------------------------------------------------- */

const AiKoll: React.FC = () => {
  const { lang, tr } = useLang();
  return (
    <section id="ai-koll" className="yta-textur relative py-16 md:py-24 scroll-mt-24 [overflow:clip] w-full px-5 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto relative z-10">
        <Reveal>
          <div className="kort p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
              <div className="min-w-0">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent-ljus">
                    <ClipboardCheck size={24} />
                  </span>
                  <h2 className="font-display font-extrabold text-[2.25rem] leading-[1.05] md:text-5xl text-fg">
                    {tr('Gratis AI-genomgång', 'Free AI audit')}
                  </h2>
                </div>

                <p className="mt-6 text-lg font-semibold text-fg">{tr('Första steget inför en AI-workshop.', 'The first step before an AI workshop.')}</p>
                <p className="mt-3 max-w-xl text-base md:text-lg text-dump leading-[1.7]">
                  {tr(
                    'Du berättar hur du jobbar i dag och vad som tar din tid. Vi använder svaren för att lägga upp workshopen kring det ni faktiskt jobbar med.',
                    'You tell us how you work today and what takes up your time. We use your answers to plan the workshop around the work you actually do.'
                  )}
                </p>


                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  {/* Opens in a new tab so the site stays open behind the form */}
                  <a href={auditHref(lang)} target="_blank" rel="noopener" className="knapp knapp-primar shrink-0 whitespace-nowrap self-start">
                    {tr('Starta genomgången', 'Start the audit')}
                    <ArrowRight className="h-[18px] w-[18px]" />
                    <span className="sr-only">{tr(' (öppnas i ny flik)', ' (opens in a new tab)')}</span>
                  </a>
                  <p className="text-dump text-[15px]">
                    {tr('Workshoparna håller jag tillsammans med Sixten Hultbäck.', 'I run the workshops together with Sixten Hultbäck.')}
                  </p>
                </div>
              </div>

              <KollScene />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AiKoll;
