'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';

import { portfolioLanding } from '@/data/portfolio-landing';
import { portfolioProfile } from '@/data/portfolio-profile';
import type { RailItem } from '@/lib/portfolio/types';
import { portfolioFocusRing } from './portfolio-interaction-styles';

const PROJECT_FAN_MEDIA =
  '(min-width: 1200px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const PROJECT_FAN_EXPAND_DURATION_MS = 700;

function ProjectCard({
  projectIndex,
  onClick,
}: {
  projectIndex: number;
  onClick: () => void;
}) {
  const project = portfolioLanding.projects[projectIndex];

  return (
    <div
      className="portfolio-landing-project-card-wrap"
      style={{
        '--project-index': projectIndex,
        '--project-rotation': `${project.rotation}deg`,
      } as React.CSSProperties}
    >
      <button
        type="button"
        onClick={onClick}
        className={[
          'group flex w-[270px] shrink-0 cursor-pointer flex-col items-start overflow-hidden rounded-[24px] bg-panel glass-soft text-left ring-1 ring-inset ring-stroke shadow-[0_6px_15px_rgba(0,0,0,0.28)]',
          'transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(0,0,0,0.34)]',
          portfolioFocusRing,
        ].join(' ')}
        aria-label={`Открыть кейс: ${project.title}`}
      >
        <div className="flex w-full shrink-0 flex-col items-start rounded-[24px] border-x-4 border-t-4 border-transparent bg-surface">
          <div className="relative h-[180px] w-full shrink-0 overflow-hidden">
            <Image
              src={project.image.src}
              alt=""
              aria-hidden="true"
              width={project.image.width}
              height={project.image.height}
              sizes="270px"
              className={project.image.imageClassName}
            />
          </div>
          <div className="flex w-full shrink-0 flex-col items-start gap-2 overflow-hidden p-4 [word-break:break-word]">
            <h3 className="w-full text-[17px] font-medium leading-[normal] text-foreground">{project.title}</h3>
            <p className="w-full text-[13px] leading-[normal] text-copy">{project.subtitle}</p>
          </div>
        </div>
        <div className="flex w-full shrink-0 flex-col items-start rounded-[12px] px-4 pb-3 pt-2">
          <p className="w-full whitespace-pre-wrap text-[13px] font-medium leading-[normal] text-copy [word-break:break-word]">
            {project.result}
          </p>
        </div>
      </button>
    </div>
  );
}

export function PortfolioLandingView({
  railItems,
  onRailClick,
  onContactClick,
}: {
  railItems: RailItem[];
  onRailClick: (item: RailItem) => void;
  onContactClick: () => void;
}) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const projectExpandTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [scrollEnabled, setScrollEnabled] = useState(false);
  const caseItemsById = useMemo(
    () => new Map(railItems.filter((item) => item.kind === 'case').map((item) => [item.id, item])),
    [railItems],
  );

  const projects = portfolioLanding.projects
    .map((project) => ({ project, item: caseItemsById.get(project.id) }))
    .filter((entry): entry is { project: (typeof portfolioLanding.projects)[number]; item: RailItem } => Boolean(entry.item));

  function clearProjectExpandTimer() {
    if (projectExpandTimerRef.current !== null) {
      clearTimeout(projectExpandTimerRef.current);
      projectExpandTimerRef.current = null;
    }
  }

  function expandProjects() {
    if (!window.matchMedia(PROJECT_FAN_MEDIA).matches) return;

    setExpanded(true);

    if (scrollEnabled || projectExpandTimerRef.current !== null) return;

    projectExpandTimerRef.current = setTimeout(() => {
      projectExpandTimerRef.current = null;
      setScrollEnabled(true);
    }, PROJECT_FAN_EXPAND_DURATION_MS);
  }

  function collapseProjects() {
    clearProjectExpandTimer();
    setScrollEnabled(false);
    setExpanded(false);
    if (window.matchMedia(PROJECT_FAN_MEDIA).matches) {
      railRef.current?.scrollTo({ left: 0, behavior: 'auto' });
    }
  }

  useEffect(() => clearProjectExpandTimer, []);

  return (
    <main className="portfolio-landing min-h-[100dvh] overflow-x-clip portfolio-page text-foreground">
      <header className="portfolio-landing-header-shell sticky top-0 z-30 w-full bg-chrome backdrop-blur-md max-md:bg-panel max-md:backdrop-blur-none">
        <div className="portfolio-landing-header mx-auto flex h-[84px] w-full max-w-[1124px] items-center justify-between">
          <div className="flex min-w-0 items-start gap-2.5 whitespace-nowrap md:items-center">
            <span className="text-[15px] font-semibold leading-5 text-foreground">{portfolioLanding.name}</span>
            <span className="text-[14px] leading-[18px] text-subtle">•</span>
            <span className="text-[14px] leading-[18px] text-subtle">{portfolioLanding.role}</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/cv/andrey-makarevich-product-designer.pdf"
              download
              aria-label="Скачать CV"
              className={`inline-flex min-h-11 items-center justify-center rounded-full bg-surface px-[18px] py-2 text-[15px] font-medium leading-5 text-foreground transition-colors hover:bg-hover ${portfolioFocusRing}`}
            >
              <span className="hidden md:inline">Скачать CV</span>
              <span className="inline md:hidden">CV</span>
            </a>
            <button
              type="button"
              onClick={onContactClick}
              className={`inline-flex min-h-11 items-center justify-center rounded-full bg-action px-[18px] py-2 text-[15px] font-medium leading-5 text-action-ink transition-colors hover:bg-action-hover ${portfolioFocusRing}`}
            >
              Написать мне
            </button>
          </div>
        </div>
      </header>

      <div className="portfolio-landing-content mx-auto w-full max-w-[1124px] pb-[46px] pt-6">
        <section className="flex flex-col items-center pt-6 text-center">
          <div className="flex items-start justify-center gap-4">
            <div className="relative mt-1 size-[86px] shrink-0 rotate-[-3deg] overflow-hidden rounded-[24px] border-4 border-stroke shadow-[0_6px_8px_rgba(0,0,0,0.16)]">
              <Image
                src={portfolioProfile.portrait.src}
                alt="Андрей Макаревич"
                fill
                sizes="86px"
                className="object-cover"
                style={{ objectPosition: portfolioProfile.portrait.focalPosition }}
                priority
              />
            </div>
            <h1 className="portfolio-landing-title text-[68px] font-semibold leading-[84px] tracking-[-0.045em] text-foreground">
              <span className="hidden md:inline">{portfolioLanding.name}</span>
              <span className="inline md:hidden">Андрей<br />Макаревич</span>
            </h1>
          </div>
          <p className="mt-4 max-w-[842px] text-[20px] leading-6 text-copy">
            {portfolioLanding.description}
          </p>
          <div className="portfolio-landing-tags no-scrollbar mt-7 max-w-full overflow-hidden pb-1">
            <div className="portfolio-landing-tags-track">
              {[0, 1, 2].map((copyIndex) => (
                <div
                  key={copyIndex}
                  className="portfolio-landing-tags-group"
                  aria-hidden={copyIndex === 0 ? undefined : true}
                >
                  {portfolioLanding.tags.map((tag) => (
                    <span key={tag} className="shrink-0 rounded-full border border-stroke bg-surface px-4 py-[11px] text-[15px] font-medium leading-5 text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-landing-experience mt-12 pt-6" aria-labelledby="experience-title">
          <h2 id="experience-title" className="text-[24px] font-semibold leading-[30px] text-foreground">Где работал</h2>
          <ol className="portfolio-landing-experience-rail no-scrollbar flex overflow-hidden" tabIndex={0} aria-label="Опыт работы">
            {portfolioLanding.experience.map((item) => (
              <li key={item.company} className="portfolio-landing-experience-item min-w-0 flex-1">
                <p className="text-[13px] leading-[18px] text-muted">{item.period}</p>
                <h3 className="mt-[3px] text-[17px] font-semibold leading-[22px] text-foreground">{item.company}</h3>
                <p className="mt-[3px] pr-6 text-[13px] leading-[18px] text-muted">{item.role}</p>
                <div className="mt-4 flex items-center gap-2 px-[5px] py-1" aria-hidden="true">
                  <span className="size-2.5 shrink-0 rounded-full bg-subtle ring-2 ring-background" />
                  <span className="h-[1.5px] flex-1 bg-stroke" />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className={`portfolio-landing-projects mt-12 pb-6 ${expanded ? 'is-expanded' : ''} ${scrollEnabled ? 'is-scrollable' : ''}`}
          style={{ '--project-count': projects.length } as React.CSSProperties}
          aria-labelledby="projects-title"
          onMouseEnter={expandProjects}
          onMouseLeave={(event) => {
            if (!event.currentTarget.querySelector(':focus-visible')) collapseProjects();
          }}
          onFocus={expandProjects}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
              collapseProjects();
            }
          }}
        >
          <h2 id="projects-title" className="text-[24px] font-semibold leading-[30px] text-foreground">Кейсы</h2>
          <div ref={railRef} className="portfolio-landing-project-rail no-scrollbar overflow-x-auto overflow-y-visible" tabIndex={0} aria-label="Список проектов">
            <div className="portfolio-landing-project-track">
              {projects.map(({ item }, index) => <ProjectCard key={item.id} projectIndex={index} onClick={() => onRailClick(item)} />)}
            </div>
          </div>
        </section>
      </div>

      <footer className="portfolio-landing-footer mx-auto max-w-[1124px] border-t border-stroke py-6 text-[13px] leading-[18px] text-subtle">
        © {new Date().getFullYear()} Андрей Макаревич. Дизайн портфолио.
      </footer>

      <button type="button" onClick={onContactClick} className={`portfolio-landing-mobile-contact fixed z-20 min-h-12 rounded-full bg-action px-6 text-[15px] font-medium leading-5 text-action-ink shadow-[0_8px_20px_rgba(0,0,0,0.18)] ${portfolioFocusRing}`}>
        Написать мне
      </button>
    </main>
  );
}
