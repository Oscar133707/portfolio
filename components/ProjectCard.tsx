import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import BrowserFrame from './BrowserFrame';
import { useLang } from '../i18n';

interface ProjectCardProps {
  project: Project;
}

// Reveal is applied by the parent row (a per-card reveal would keep off-screen
// cards in the mobile swipe row invisible)
const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { tr } = useLang();
  const host = new URL(project.link).hostname.replace(/^www\./, '');

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="kort kort-interaktiv group flex h-full flex-col p-3"
    >
      <BrowserFrame
        url={host}
        src={project.imageUrl}
        alt={tr(`Startsidan på ${host}`, `The ${host} homepage`)}
        imgClassName="transition-transform duration-700 ease-mjuk group-hover:scale-[1.03]"
      />
      <div className="flex flex-1 items-start justify-between gap-4 px-3 pb-3 pt-6">
        <div>
          <h3 className="font-display text-2xl font-bold text-fg">{project.title}</h3>
          <p className="mt-2 text-[15px] text-dump leading-[1.7]">{project.description}</p>
        </div>
        <span className="kort-pil" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <span className="sr-only">{tr('(öppnas i ny flik)', '(opens in a new tab)')}</span>
    </a>
  );
};

export default ProjectCard;
