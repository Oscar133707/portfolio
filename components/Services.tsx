import React from 'react';
import { Monitor, Sparkles, Users, ArrowUpRight, Mail, Send, MousePointer2, LucideIcon } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { useSceneInView } from './useSceneInView';
import { useLang, auditHref } from '../i18n';

// Stagger index for the CSS micro-scenes (read as var(--i) in index.css)
const stagger = (i: number) => ({ '--i': i } as React.CSSProperties);

// Shared scene shell: compact so all three cards fit one screen height on desktop
const sceneClass = 'relative h-[204px] overflow-hidden rounded-2xl border border-linje bg-bas';

/* ---- Micro-scene: a site building itself, then going live --------------- */

const WebScene: React.FC = () => {
  const [ref, visible, paused] = useSceneInView<HTMLDivElement>();
  const { tr } = useLang();
  return (
    <div ref={ref} aria-hidden="true" className={`${sceneClass} ${visible ? 'is-visible' : ''} ${paused ? 'scen-paus' : ''}`}>
      <div className="fonster-list">
        <span className="fonster-prick" />
        <span className="fonster-prick" />
        <span className="fonster-prick" />
        <span className="ml-2 flex-1 rounded-full bg-bas/70 px-3 py-0.5 text-center text-[11px] text-dump-svag">
          {tr('dittforetag.se', 'yourcompany.com')}
        </span>
        <span className="w-10" />
      </div>

      <div className="relative p-4">
        <div className="flex items-center justify-between">
          <span className="bygg-block h-2.5 w-16 rounded-full bg-fg/30" style={stagger(0)} />
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <span key={i} className="bygg-block h-2 w-8 rounded-full bg-fg/10" style={stagger(i)} />
            ))}
          </div>
        </div>

        <span className="bygg-block mt-4 block h-3.5 w-3/4 rounded-md bg-fg/25" style={stagger(4)} />
        <span className="bygg-block mt-2 block h-3.5 w-1/2 rounded-md bg-fg/25" style={stagger(5)} />
        <span className="bygg-block mt-3 block h-2 w-2/3 rounded-full bg-fg/10" style={stagger(6)} />
        <span className="bygg-block mt-3 block h-7 w-24 rounded-full bg-accent" style={stagger(7)} />

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[8, 9, 10].map((i) => (
            <span key={i} className="bygg-block h-6 rounded-lg border border-linje bg-yta-hog" style={stagger(i)} />
          ))}
        </div>

        <span className="bygg-svep" />

        {/* Cursor glides to the CTA and "clicks" it */}
        <MousePointer2
          className="bygg-markor absolute left-[150px] top-[62px] h-4 w-4 fill-fg text-fg"
          style={{ '--mx': '-84px', '--my': '62px' } as React.CSSProperties}
        />

        {/* "Published" toast — outer span positions, inner span animates (keeps transforms apart) */}
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2">
          <span className="bygg-live inline-flex items-center gap-1.5 rounded-full border border-guld/30 bg-yta-hog/95 px-3 py-1.5 text-[11px] font-semibold text-guld shadow-svavande backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-guld" />
            {tr('Publicerad', 'Published')}
          </span>
        </span>
      </div>
    </div>
  );
};

/* ---- Micro-scene: an enquiry flowing through an AI step ----------------- */

interface FlowNodeProps {
  icon: LucideIcon;
  label: string;
  center?: boolean;
}

const FlowNode: React.FC<FlowNodeProps> = ({ icon: Icon, label, center }) => (
  <div className="flex flex-col items-center gap-2">
    <span
      className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${
        center ? 'bg-accent text-white shadow-[0_0_28px_-6px_rgb(39_96_241/0.6)]' : 'border border-linje bg-yta-hog text-dump'
      }`}
    >
      {center && (
        <>
          <span className="puls-ring" style={stagger(0)} />
          <span className="puls-ring" style={stagger(1)} />
        </>
      )}
      <Icon size={20} />
    </span>
    <span className="text-[11px] font-medium text-dump-svag">{label}</span>
  </div>
);

const AiScene: React.FC = () => {
  const [ref, visible, paused] = useSceneInView<HTMLDivElement>();
  const { tr } = useLang();
  const logRows = [
    tr('Förfrågan sorterad som offert', 'Enquiry sorted as a quote request'),
    tr('Personligt svar skickat', 'Personal reply sent'),
    tr('Kontakten sparad i kundregistret', 'Contact saved to the CRM'),
  ];
  return (
    <div ref={ref} aria-hidden="true" className={`${sceneClass} px-4 py-4 ${visible ? 'is-visible' : ''} ${paused ? 'scen-paus' : ''}`}>
      <div className="flex items-start gap-3">
        <FlowNode icon={Mail} label={tr('Förfrågan', 'Enquiry')} />
        <div className="flode-spar mt-6"><span className="flode-paket" style={stagger(0)} /></div>
        <FlowNode icon={Sparkles} label="AI" center />
        <div className="flode-spar mt-6"><span className="flode-paket" style={stagger(1)} /></div>
        <FlowNode icon={Send} label={tr('Svar', 'Reply')} />
      </div>

      <ul className="mt-4 space-y-1.5">
        {logRows.map((row, i) => (
          <li
            key={i}
            className="logg-rad flex items-center gap-2.5 rounded-xl border border-linje bg-yta/70 px-3 py-1.5 text-[12.5px] text-dump"
            style={stagger(i)}
          >
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-guld" />
            {row}
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ---- Micro-scene: a team workshop, questions and answers ----------------- */

const KonsultScene: React.FC = () => {
  const [ref, visible, paused] = useSceneInView<HTMLDivElement>();
  const { tr } = useLang();
  // Illustrative conversation only — no promises or numbers
  const bubbles = [
    { from: 'team', text: tr('Hur kan AI hjälpa oss med offerterna?', 'How can AI help us with our quotes?') },
    { from: 'oscar', text: tr('Vi testar på era egna mallar, steg för steg.', "Let's try it on your own templates, step by step.") },
    { from: 'team', text: tr('Kan alla i teamet göra det sen?', 'Can the whole team do it afterwards?') },
  ];
  return (
    <div ref={ref} aria-hidden="true" className={`${sceneClass} px-4 py-4 ${visible ? 'is-visible' : ''} ${paused ? 'scen-paus' : ''}`}>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {['bg-accent/80', 'bg-guld/70', 'bg-fg/60', 'bg-accent-ljus/50'].map((bg, i) => (
            <span key={i} className={`h-7 w-7 rounded-full border-2 border-bas ${bg}`} />
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-linje bg-yta-hog px-2.5 py-1 text-[11px] font-medium text-dump">
          <span className="relative flex h-1.5 w-1.5">
            <span className="puls-ring" style={stagger(0)} />
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Workshop
        </span>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {bubbles.map((b, i) => (
          <li
            key={i}
            style={stagger(i)}
            className={`logg-rad max-w-[85%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug ${
              b.from === 'oscar'
                ? 'self-start rounded-bl-md bg-accent text-white'
                : 'self-end rounded-br-md border border-linje bg-yta-hog text-fg'
            }`}
          >
            {b.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ---- Service card -------------------------------------------------------- */

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  scene: React.ReactNode;
  cta: { label: string; href: string; newTab?: boolean };
  delay: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon: Icon, scene, cta, delay }) => {
  const { tr } = useLang();
  return (
    <Reveal delay={delay} className="h-full">
      <article className="kort kort-interaktiv flex h-full flex-col p-3">
        {scene}

        <div className="flex flex-1 flex-col px-2 pb-1 pt-4 sm:px-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-ljus">
              <Icon size={20} />
            </span>
            <h3 className="font-display text-2xl font-bold text-fg">{title}</h3>
          </div>
          <p className="mt-2.5 mb-4 text-[15px] text-dump leading-[1.65]">{description}</p>

          <a
            href={cta.href}
            {...(cta.newTab ? { target: '_blank', rel: 'noopener' } : {})}
            className="mt-auto flex items-center justify-between gap-3 border-t border-linje pt-4 font-medium text-fg"
          >
            {cta.label}
            {cta.newTab && <span className="sr-only">{tr(' (öppnas i ny flik)', ' (opens in a new tab)')}</span>}
            <span className="kort-pil">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </div>
      </article>
    </Reveal>
  );
};

const Services: React.FC = () => {
  const { lang, tr } = useLang();
  const discuss = { label: tr('Diskutera ditt projekt', 'Discuss your project'), href: '#contact' };

  return (
    <section id="services" className="yta-textur yta-spegel relative py-16 lg:py-12 scroll-mt-24 [overflow:clip] w-full px-5 sm:px-6 lg:px-8">
      <div className="skiljelinje absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          className="!mb-8"
          title={tr('Tjänster', 'Services')}
          lead={tr(
            'Helhetslösningar inom digital utveckling. Jag kombinerar teknisk expertis med affärsförståelse för att skapa värde.',
            'End-to-end digital solutions. I combine technical skills with business understanding to create value.'
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          <ServiceCard
            icon={Monitor}
            scene={<WebScene />}
            title={tr('Webbutveckling', 'Web development')}
            description={tr(
              'Responsiva, snabba och användarvänliga hemsidor byggda med modern teknik som React och Tailwind CSS.',
              'Responsive, fast and user-friendly websites built with modern technology like React and Tailwind CSS.'
            )}
            cta={discuss}
            delay={0}
          />

          <ServiceCard
            icon={Sparkles}
            scene={<AiScene />}
            title={tr('AI-automation', 'AI automation')}
            description={tr(
              'Effektivisera arbetsflöden genom att implementera smarta AI-assistenter och automatiseringar som sparar tid.',
              'Streamline workflows with smart AI assistants and automations that save time.'
            )}
            cta={discuss}
            delay={0.08}
          />

          <ServiceCard
            icon={Users}
            scene={<KonsultScene />}
            title={tr('AI-konsult', 'AI consulting')}
            description={tr(
              'Workshops och rådgivning som hjälper ditt team att komma igång med AI i det ni redan gör.',
              'Workshops and advice that help your team get started with AI in the work you already do.'
            )}
            cta={{ label: tr('Gratis AI-genomgång', 'Free AI audit'), href: auditHref(lang), newTab: true }}
            delay={0.16}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
