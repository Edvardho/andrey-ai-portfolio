import type { WorkspaceLayoutMode } from '@/lib/portfolio/workspace-layout';

export function PortfolioUserBubble({
  text,
  layoutMode = 'desktop',
}: {
  text: string;
  layoutMode?: WorkspaceLayoutMode;
}) {
  const compact = layoutMode === 'compact';

  return (
    <div className="flex justify-end">
      <div className={compact
        ? 'w-[280px] max-w-full rounded-[20px] bg-active p-4'
        : 'max-w-[392px] rounded-[24px] bg-active px-4 py-[14px]'}>
        <div className={compact
          ? 'text-[14px] font-semibold leading-5 text-foreground'
          : 'text-[16px] font-semibold leading-[22px] text-foreground'}>Вы</div>
        <div className={compact
          ? 'mt-1 w-full text-[14px] font-normal leading-[1.4] text-foreground'
          : 'mt-1 w-full text-[16px] font-normal leading-[1.45] text-foreground'}>{text}</div>
      </div>
    </div>
  );
}
