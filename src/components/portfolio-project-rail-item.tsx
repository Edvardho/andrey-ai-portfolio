'use client';

import clsx from 'clsx';
import Image from 'next/image';
import { portfolioProfile } from '@/data/portfolio-profile';
import { portfolioSelectedSurface, portfolioSoftSurfaceBorder } from './portfolio-interaction-styles';

type RailThumbConfig = {
  src: string;
  imageClassName: string;
};

const railThumbMap: Record<string, RailThumbConfig> = {
  'alfa-smart': {
    src: '/cases/alfa-smart/rail.png',
    imageClassName: 'absolute h-[172.95%] w-[93.94%] max-w-none left-[3.03%] top-[5.58%]',
  },
  chatpoint: {
    src: '/cases/chatpoint/rail.png',
    imageClassName: 'absolute h-full w-[160.32%] max-w-none left-[-12.24%] top-[16.6%]',
  },
  siebel: {
    src: '/cases/siebel/rail.png',
    imageClassName: 'absolute h-[121.17%] w-[150.6%] max-w-none left-[-45.67%] top-[9.01%]',
  },
  'expenses-card-holders': {
    src: '/cases/expenses-card-holders/rail.png',
    imageClassName: 'absolute h-[172.61%] w-[90.08%] max-w-none left-[4.96%] top-[2.82%]',
  },
  'subscription-sharing': {
    src: '/cases/subscription-sharing/rail.png',
    imageClassName: 'absolute h-[181.39%] w-[88.19%] max-w-none left-[5.9%] top-[1.65%]',
  },
  'ux-ui-wannabelike': {
    src: '/cases/ux-ui-wannabelike/rail.png',
    imageClassName: 'absolute h-[223.85%] w-full max-w-none left-0 top-0',
  },
  experience: {
    src: portfolioProfile.portrait.src,
    imageClassName: 'absolute inset-0 h-full w-full object-cover object-[50%_18%]',
  },
};

export function PortfolioProjectRailItem({
  id,
  title,
  subtitle,
  selected,
}: {
  id: string;
  title: string;
  subtitle: string;
  selected: boolean;
}) {
  const thumb = railThumbMap[id];

  return (
    <div
      className={clsx(
        'relative flex h-[90px] w-[280px] items-center gap-3 overflow-hidden rounded-[18px] border glass-soft px-4 py-4 text-left transition-colors duration-150',
        selected ? portfolioSelectedSurface : portfolioSoftSurfaceBorder,
      )}
    >
      <div className="relative size-[56px] shrink-0 overflow-hidden rounded-[16px] border border-stroke bg-media">
        <div className="absolute inset-0 overflow-hidden rounded-[16px]">
          {thumb ? (
            <Image
              src={thumb.src}
              alt=""
              width={180}
              height={180}
              sizes="56px"
              className={thumb.imageClassName}
              priority={selected}
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-surface">
              <span className="text-[13px] font-semibold uppercase leading-4 tracking-[0.12em] text-muted">
                {title.slice(0, 2)}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[15px] font-semibold leading-[1.2] text-foreground">{title}</div>
        <div className="mt-1 text-[13px] leading-[1.35] text-copy">{subtitle}</div>
      </div>
    </div>
  );
}
