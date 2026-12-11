'use client';

import { motion } from 'framer-motion';

import { WORKSPACE_EASE } from './portfolio-motion';
import { PortfolioButton } from './portfolio-button';
import { portfolioFocusRing } from './portfolio-interaction-styles';

export function PortfolioDesktopHeader({
  onContactClick,
  onHomeClick,
  ctaSource,
  showDivider,
  constrainToLandingFrame = false,
}: {
  onContactClick: (source: 'entry' | 'header') => void;
  onHomeClick: () => void;
  ctaSource: 'entry' | 'header';
  showDivider: boolean;
  constrainToLandingFrame?: boolean;
}) {
  return (
    <motion.header
      animate={{ borderColor: showDivider ? 'rgba(255,255,255,0.135)' : 'rgba(255,255,255,0)' }}
      transition={{ duration: 0.4, ease: WORKSPACE_EASE }}
      className="h-[84px] shrink-0 border-b"
    >
      <div
        className={
          constrainToLandingFrame
            ? 'portfolio-desktop-frame mx-auto flex h-full items-center justify-between'
            : 'flex h-full items-center justify-between'
        }
      >
        <button
          type="button"
          onClick={onHomeClick}
          className="flex cursor-pointer items-center gap-[10px] whitespace-nowrap rounded-[10px] text-left transition-opacity duration-150 hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label="Вернуться на главную"
        >
          <span className="text-[15px] font-semibold leading-5 text-foreground">Андрей Макаревич</span>
          <span className="text-[14px] leading-[18px] text-subtle">•</span>
          <span className="text-[14px] leading-[18px] text-subtle">Product Designer</span>
        </button>

        <div className="flex items-center gap-3">
          <a
            href="/cv/andrey-makarevich-product-designer.pdf"
            download
            aria-label="Скачать CV"
            className={`inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-surface px-[18px] text-[15px] font-medium leading-5 text-foreground transition-colors hover:bg-hover ${portfolioFocusRing}`}
          >
            Скачать CV
          </a>
          <PortfolioButton onClick={() => onContactClick(ctaSource)}>Написать мне</PortfolioButton>
        </div>
      </div>
    </motion.header>
  );
}
