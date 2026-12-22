import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import Reveal from './Reveal';
import BrowserFrame from './BrowserFrame';
import PhoneFrame from './PhoneFrame';
import { CaseStudyData } from '../types';
import { useLang } from '../i18n';

interface CaseStudyProps {
  data: CaseStudyData;
}

// Large case block: screenshot + accent media on one side, story + proof on the other.
// `reversed` mirrors the layout on lg so stacked cases don't look identical.
const CaseStudy: React.FC<CaseStudyProps> = ({ data }) => {
  const { title, subtitle, description, link, screenshot, screenshotAlt, accent, results, quote, note, delivered, reversed } = data;
  const { tr } = useLang();
  const host = new URL(link).hostname.replace(/^www\./, '');

  // Accent always hangs off the card's outer (right) edge so it never covers the
  // site's headline or crowds the text column; tilt flips for the mirrored case
  const accentPosition = `-right-3 lg:-right-6 ${reversed ? '-rotate-[3deg]' : 'rotate-[3deg]'}`;

  return (
    <Reveal>
      <article className="kort p-3 sm:p-4 lg:p-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Screenshot + accent media (always first on mobile) */}
          <div className={`relative lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
            <BrowserFrame url={host} src={screenshot} alt={screenshotAlt} />
            {accent.kind === 'photo' ? (
              <figure className={`hidden sm:block absolute -bottom-6 ${accentPosition} w-32 lg:w-36 rounded-2xl border border-linje bg-yta p-1.5 shadow-svavande`}>
                <img
                  src={accent.src}
                  alt={accent.alt}
                  className="aspect-[3/4] w-full rounded-xl object-cover"
                  loading="lazy"
                />
              </figure>
            ) : (
              <PhoneFrame
                src={accent.src}
                alt={accent.alt}
                className={`hidden sm:block absolute -bottom-6 ${accentPosition} w-28 lg:w-36`}
              />
            )}
          </div>

          {/* Story + proof */}
          <div className={`lg:col-span-5 px-3 pb-4 sm:px-4 lg:py-4 ${reversed ? 'lg:order-1 lg:pl-4 lg:pr-0' : 'lg:px-0 lg:pr-4'}`}>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-fg">{title}</h3>
            <p className="mt-1 text-sm font-medium text-guld">{subtitle}</p>
            <p className="mt-5 text-[15px] md:text-base text-dump leading-[1.7]">{description}</p>

            {results && results.length > 0 ? (
              <dl className="mt-7 grid grid-cols-3 gap-2">
                {results.map((r) => (
                  <div key={r.value} className="rounded-2xl border border-linje bg-bas/50 px-3 py-4">
                    <dt className="sr-only">{r.label}</dt>
                    <dd>
                      <span className="block font-display text-2xl md:text-[1.75rem] font-bold text-fg tabular-nums leading-none">
                        {r.value}
                      </span>
                      <span className="mt-2 block text-xs text-dump-svag leading-snug">{r.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : quote ? (
              <figure className="mt-7 rounded-2xl border border-linje bg-bas/50 px-5 py-4">
                <blockquote className="text-[15px] md:text-base text-fg leading-[1.7]">
                  ”{quote.text}”
                </blockquote>
                <figcaption className="mt-3 text-sm text-dump-svag">
                  <span className="font-medium text-fg">{quote.name}</span>
                  {quote.role && <>, {quote.role}</>}
                </figcaption>
              </figure>
            ) : note ? (
              // Oscar's own note is hidden on phones to keep the case short there (shown from md up)
              <p className="hidden md:block mt-7 rounded-2xl border border-linje border-l-2 border-l-guld bg-bas/50 px-5 py-4 text-[15px] md:text-base text-fg/90 leading-[1.7]">
                {note}
              </p>
            ) : null}

            <ul className="mt-6 flex flex-wrap gap-2">
              {delivered.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5 rounded-full border border-linje px-3 py-1.5 text-[13px] text-dump">
                  <Check size={13} className="text-accent-ljus" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="knapp knapp-primar mt-8 w-full sm:w-auto"
            >
              {tr('Besök', 'Visit')} {host}
              <span className="sr-only">{tr(' (öppnas i ny flik)', ' (opens in a new tab)')}</span>
              <ArrowUpRight className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export default CaseStudy;
