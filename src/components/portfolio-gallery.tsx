import type { ArtifactOpenTarget, GalleryItem } from '@/lib/portfolio/types';
import { getLoadedCaseById } from '@/data/portfolio-case-loader.client';
import { PortfolioPreviewSurface } from './portfolio-preview-surface';

function getArtifact(caseId: string, artifactId: string) {
  return getLoadedCaseById(caseId)?.artifacts.find((artifact) => artifact.id === artifactId);
}

export function PortfolioGallery({
  items,
  caseId,
  onOpenArtifact,
}: {
  items: GalleryItem[];
  caseId: string | null;
  onOpenArtifact: (target: ArtifactOpenTarget) => void;
}) {
  return (
    <div className="grid gap-4 xl:grid-cols-4 md:grid-cols-2">
      {items.map((item) => {
        const artifact = caseId ? getArtifact(caseId, item.artifactId) : undefined;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenArtifact({ artifactId: item.artifactId, caseId: caseId ?? undefined })}
            className="cursor-pointer rounded-[28px] border border-stroke glass-soft p-4 text-left shadow-[0_10px_28px_rgba(34,28,20,0.04)] transition hover:border-stroke-strong hover:shadow-[0_16px_36px_rgba(34,28,20,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <PortfolioPreviewSurface
              src={artifact?.imageUrl}
              title={item.title}
              subtitle={artifact?.caption}
              badge={artifact?.sourceLabel ?? 'Artifact'}
              className="aspect-[1.05/1] h-auto w-full"
            />
            <div className="mt-4 text-[17px] font-semibold leading-6 text-foreground">{item.title}</div>
            <div className="mt-2 text-[15px] leading-7 text-muted">{item.description}</div>
          </button>
        );
      })}
    </div>
  );
}
