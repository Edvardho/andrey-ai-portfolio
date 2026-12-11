'use client';

import { useState } from 'react';
import { PortfolioFadeInImage } from './portfolio-fade-in-image';

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function PortfolioPreviewSurface({
  src,
  title,
  subtitle,
  badge,
  className,
}: {
  src?: string;
  title: string;
  subtitle?: string;
  badge?: string;
  className?: string;
}) {
  const [broken, setBroken] = useState(false);

  if (src && !broken) {
    return (
      <div className={cx('relative overflow-hidden rounded-[24px] border border-stroke bg-panel', className)}>
        <PortfolioFadeInImage
          src={src}
          alt={title}
          fill
          sizes="(min-width: 1280px) 260px, 50vw"
          className="h-full w-full object-cover"
          onError={() => setBroken(true)}
        />
      </div>
    );
  }

  return (
      <div
      className={cx(
        'overflow-hidden rounded-[24px] border border-stroke glass-soft',
        className,
      )}
    >
      <div className="flex h-full flex-col justify-between p-4">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full border border-stroke bg-surface px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            {badge ?? 'Preview'}
          </span>
          <div className="h-10 w-10 rounded-2xl border border-stroke bg-active" />
        </div>
        <div>
          <div className="text-base font-semibold text-foreground">{title}</div>
          {subtitle ? <div className="mt-2 text-sm leading-6 text-muted">{subtitle}</div> : null}
        </div>
      </div>
    </div>
  );
}
