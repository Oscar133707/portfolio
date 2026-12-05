import React from 'react';
import ProjectCard from './ProjectCard';
import CaseStudy from './CaseStudy';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { useAutoSwipe, AUTO_SWIPE_DWELL_MS } from './useAutoSwipe';
import { Project, CaseStudyData } from '../types';

// Large cases above the grid. Only verified facts here — don't invent results or quotes.
const cases: CaseStudyData[] = [
  {
    title: '95 Garage',
    subtitle: 'Bilrekond & detailing i Ljungby',
    description:
      'En webbplats byggd för att göra besökare till bokningar: den lyfter fram kundernas omdömen och gör det enkelt att boka. De första förfrågningarna via sajten kom inom två dygn efter lansering.',
    link: 'https://95garage.se',
    screenshot: '/compressed 2/95garage-skarm.jpg',
    screenshotAlt: 'Startsidan på 95garage.se, premium bilrekond i Ljungby',
    accent: { kind: 'photo', src: '/compressed 2/95garage-handslag.jpg', alt: 'Handslag med 95 Garage' },
    results: [
      { value: '5,0', label: 'i snittbetyg från kunderna' },
      { value: '250+', label: 'nöjda kunder' },
      { value: '48 h', label: 'till första förfrågan efter lansering' },
    ],
    delivered: ['Bokningsformulär', 'Galleri med före & efter', 'Egna sidor per tjänst', 'Recensioner & FAQ'],
  },
  {
    title: 'Carlström Fitness',
    subtitle: 'PT & gruppträning i Jönköping',
    description:
      'Ny hemsida för Patrik Carlströms träningsstudio. Mest tid gick till mobilen: sidan ska kännas proffsig när man scrollar och klickar runt, och det ska vara lätt att ringa eller anmäla sig var man än är på sidan.',
    link: 'https://baratraning.se',
    screenshot: '/compressed 2/carlstrom-skarm.jpg',
    screenshotAlt: 'Startsidan på baratraning.se, PT och gruppträning i Jönköping',
    accent: { kind: 'phone', src: '/compressed 2/carlstrom-mobil.jpg', alt: 'Startsidan på baratraning.se i mobilen' },
    // Stand-in until Patrik's quote arrives — then replace `note` with `quote: { text, name, role }`
    note:
      'Patrik är före detta landslagstränare i taekwondo, och jag har åkt på hans träningsläger sedan jag var 14. När jag gjorde min kickboxningsdebut var det hans klubb jag tävlade för. Kul att få ge tillbaka lite.',
    delivered: ['Byggd för mobilen', 'Anmälan till gruppträning', 'Kundomdömen', 'Kontaktformulär'],
    reversed: true,
  },
];

const projects: Project[] = [
  {
    id: 3,
    title: "Mindsport",
    description: "Webbplats för Mindsport AB med modern design och responsivt gränssnitt. Visar företagets tjänster och värderingar på ett professionellt sätt.",
    imageUrl: "/compressed 2/mindsport-skarm.jpg",
    link: "https://mindsport.se",
    category: "Webb"
  },
  {
    id: 2,
    title: "Josco Travel & Tours",
    description: "Resebyrå specialiserad på resor till södra Afrika. Visar aktuella resor, föreningsresor och recensioner med fokus på användarupplevelse.",
    imageUrl: "/compressed 2/josco-skarm.jpg",
    link: "https://www.joscotours.se/",
    category: "Webb"
  }
];

const Portfolio: React.FC = () => {
  // Mobile swipe row auto-advances so both sites are seen quickly (see useAutoSwipe)
  const { rowRef, active, playing, cycle, onScroll, next } = useAutoSwipe(projects.length);

  return (
    <section id="portfolio" className="yta-textur relative py-20 md:py-28 scroll-mt-24 [overflow:clip] w-full px-5 sm:px-6 lg:px-8">
      <div className="skiljelinje absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Utvalda Projekt"
          lead="Ett urval av projekt där jag hjälpt företag att synas bättre och sälja mer online."
        />

        <div className="space-y-6 md:space-y-8">
          {cases.map((c) => (
            <CaseStudy key={c.title} data={c} />
          ))}
        </div>

        {/* Mobile: swipe row with a peek of the next card. md+: the usual 2-col grid.
            Negative margins let the row bleed to the screen edge inside the section padding. */}
        <Reveal className="mt-6 md:mt-8">
          <div
            ref={rowRef}
            onScroll={onScroll}
            className="-mx-5 sm:-mx-6 flex snap-x snap-mandatory scroll-px-5 sm:scroll-px-6 gap-4 overflow-x-auto px-5 sm:px-6 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0"
          >
            {projects.map((project) => (
              <div key={project.id} className="w-[85%] sm:w-[70%] shrink-0 snap-start md:w-auto">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>

          {/* Dots: the active one fills while its card is shown; the fill's end advances the row */}
          <div className="mt-4 flex justify-center gap-2 md:hidden" aria-hidden="true">
            {projects.map((project, i) => (
              <span
                key={project.id}
                className={`relative h-1.5 overflow-hidden rounded-full bg-linje transition-[width] duration-500 ease-mjuk ${i === active ? 'w-7' : 'w-1.5'}`}
              >
                {i === active &&
                  (playing ? (
                    <span
                      key={`${active}-${cycle}`}
                      className="dot-fyll absolute inset-0 rounded-full bg-accent-ljus"
                      style={{ '--fyll-tid': `${AUTO_SWIPE_DWELL_MS}ms` } as React.CSSProperties}
                      onAnimationEnd={next}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-full bg-accent-ljus" />
                  ))}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Portfolio;
