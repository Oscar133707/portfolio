import React from 'react';
import { Trophy } from 'lucide-react';
import Reveal from './Reveal';
import TaekwondoCarousel from './TaekwondoCarousel';
import { useLang } from '../i18n';

interface ImageItem {
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
}

const About: React.FC = () => {
  const { tr } = useLang();
  const smGold = {
    alt: tr('Oscar Johansson som Svensk Mästare 2026 med pokal och guldmedaljer', 'Oscar Johansson as Swedish Champion 2026 with trophy and gold medals'),
    label: tr('Svensk Mästare 2026', 'Swedish Champion 2026'),
  };
  const emSlovenia = {
    alt: tr('EM Slovenien 2026, Oscar Johansson med tränare', 'European Championships in Slovenia 2026, Oscar Johansson with his coach'),
    label: tr('EM Slovenien 2026', 'European Championships, Slovenia 2026'),
  };
  const vmCroatia = {
    alt: tr('VM Kroatien 2025, Oscar Johansson i tävling', 'World Championships in Croatia 2025, Oscar Johansson competing'),
    label: tr('VM Kroatien 2025', 'World Championships, Croatia 2025'),
  };
  // Mix of international competition shots + one clear SM 2026 win image
  const images: ImageItem[] = [
    { src: "/compressed 2/sm2026-guld.jpg", ...smGold },
    // Source has ~13% ceiling on top, so anchor the crop below centre (as in the desktop collage)
    { src: "/compressed 2/em-slovenien-2026.jpg", ...emSlovenia, objectPosition: '50% 55%' },
    { src: "/compressed 2/031EAC96-CABA-47BF-B058-6D094FDB808F.jpg", alt: tr("SM-final 2025, Oscar Johansson slår motståndaren", "Swedish Championship final 2025, Oscar Johansson strikes his opponent"), label: tr("SM-final 2025", "Swedish Championship final 2025") },
    { src: "/compressed 2/IMG_3531.jpg", ...vmCroatia },
    { src: "/compressed 2/592ab3c0-18ad-4c40-9c6d-abaa3181cca6 2.jpg", alt: tr("Sveriges landslag, MMC Polen 2023", "Swedish national team, MMC Poland 2023"), label: tr("MMC Polen 2023", "MMC Poland 2023") },
    { src: "/compressed 2/IMG_3505.jpg", alt: tr("Irländska mästerskapen 2024, Oscar Johansson", "Irish Championships 2024, Oscar Johansson"), label: tr("Irländska mästerskapen 2024", "Irish Championships 2024") },
  ];

  return (
    <section id="about" className="yta-textur yta-spegel relative py-20 lg:py-28 scroll-mt-24 [overflow:clip] w-full px-5 sm:px-6 lg:px-8">
      <div className="skiljelinje absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Mobile / tablet carousel */}
          <TaekwondoCarousel images={images} />

          {/* Desktop image collage — international shots + one clear SM win */}
          <Reveal className="hidden lg:grid grid-cols-5 gap-3 aspect-[5/4] xl:aspect-[6/5] min-w-0">
            {/* SM 2026 gold — the clear "I won" image */}
            <CollageImage
              className="col-span-3"
              src="/compressed 2/sm2026-guld.jpg"
              alt={smGold.alt}
              label={smGold.label}
              imgClassName="object-top"
              gold
            />

            {/* Right stack — international competitions */}
            <div className="col-span-2 grid grid-rows-2 gap-3 min-h-0">
              {/* Crop anchored below centre — the source has ~13% ceiling on top,
                  so object-top framed the roof instead of the two subjects. */}
              <CollageImage
                src="/compressed 2/em-slovenien-2026.jpg"
                alt={emSlovenia.alt}
                label={emSlovenia.label}
                imgClassName="object-[50%_55%]"
              />
              <CollageImage
                src="/compressed 2/IMG_3531.jpg"
                alt={vmCroatia.alt}
                label={vmCroatia.label}
              />
            </div>
          </Reveal>

          {/* Text content */}
          <div className="flex flex-col justify-center min-w-0">
            <Reveal as="h2" className="font-display font-extrabold text-[2.5rem] leading-[1.05] md:text-6xl text-fg mb-6">
              {tr('Om mig', 'About me')}
            </Reveal>

            <Reveal delay={0.08} className="space-y-5 text-base md:text-lg text-dump leading-[1.7]">
              <p>
                {tr(
                  'Jag heter Oscar Johansson. Jag är landslagstävlande i Taekwon-do och regerande svensk mästare, och samtidigt passionerad webbutvecklare och AI-specialist.',
                  "My name is Oscar Johansson. I compete for the Swedish national team in Taekwon-do and I'm the reigning Swedish champion, as well as a passionate web developer and AI specialist."
                )}
              </p>

              <p>
                {tr(
                  'Under sex år på Taekwon-do-mattan har jag lärt mig att excellens kräver disciplin, precision och att aldrig ge upp. Dessa värderingar formar också mitt arbete inom webbutveckling och AI-automation.',
                  'Six years on the Taekwon-do mat have taught me that excellence takes discipline, precision and never giving up. Those values shape my work in web development and AI automation too.'
                )}
              </p>
            </Reveal>

            {/* Highlighted callout */}
            <Reveal delay={0.16} className="mt-8">
              <div className="kort kort-guld p-6">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-guld/15 text-guld">
                    <Trophy size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg md:text-xl font-bold text-fg mb-2">
                      {tr('Varje projekt finansierar min Taekwon-do-karriär', 'Every project funds my Taekwon-do career')}
                    </h3>
                    <p className="text-dump leading-[1.7]">
                      {tr(
                        'Pengarna jag tjänar går direkt till internationella tävlingar, träningsläger och utrustning på elitnivå. När du arbetar med mig blir du en del av min resa mot VM-medaljer och internationell framgång.',
                        'The money I earn goes straight to international competitions, training camps and elite-level equipment. When you work with me, you become part of my journey towards World Championship medals and international success.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};

interface CollageImageProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
  imgClassName?: string;
  gold?: boolean;
}

const CollageImage: React.FC<CollageImageProps> = ({ src, alt, label, className = '', imgClassName = '', gold }) => (
  <div className={`group relative min-h-0 overflow-hidden rounded-2xl border border-linje shadow-upphojd ${className}`}>
    <img
      src={src}
      alt={alt}
      className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-mjuk group-hover:scale-[1.04] ${imgClassName}`}
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-fg/35 via-fg/5 to-transparent" />
    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/70 bg-yta/85 px-3 py-1.5 text-xs font-medium text-fg backdrop-blur-md">
      <span className={`h-1.5 w-1.5 rounded-full ${gold ? 'bg-guld' : 'bg-accent-ljus'}`} />
      {label}
    </span>
  </div>
);

export default About;
