import { portfolioFocusRing, portfolioPrimaryAction } from './portfolio-interaction-styles';

function MessageIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17L4 20V7C4 5.89543 4.89543 5 6 5H18C19.1046 5 20 5.89543 20 7V15C20 16.1046 19.1046 17 18 17H7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 10H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9 13H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PortfolioSessionLimitCard({
  messagesRemaining,
  onContactClick,
}: {
  messagesRemaining: number;
  onContactClick: () => void;
}) {
  const hasMessages = messagesRemaining > 0;

  return (
    <div className={`box-border flex w-[280px] min-w-[280px] max-w-[280px] gap-3 overflow-hidden rounded-[18px] border border-stroke glass-soft p-4 shadow-[0px_6px_10px_rgba(0,0,0,0.04)] ${hasMessages ? 'items-center' : 'items-start'}`}>
      <div className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-surface p-1">
        <div className="size-6 shrink-0">
          <MessageIcon />
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_0_0] flex-col items-start gap-1 overflow-hidden">
        <div className="w-full text-[15px] font-semibold leading-[1.2] text-foreground">
          {hasMessages ? `Осталось сообщений: ${messagesRemaining}` : 'Сообщения закончились'}
        </div>
        <div className="w-full text-[13px] font-normal leading-[1.35] text-copy">
          {hasMessages
            ? 'При достижении лимита продолжите диалог с Андреем'
            : 'Вы можете продолжить диалог с Андреем'}
        </div>
        {!hasMessages ? (
          <button
            type="button"
            onClick={onContactClick}
            className={[
              'mt-2 h-8 cursor-pointer rounded-full border px-3 text-[13px] font-medium leading-5 transition-colors duration-150',
              portfolioPrimaryAction,
              portfolioFocusRing,
            ].join(' ')}
          >
            Написать Андрею
          </button>
        ) : null}
      </div>
    </div>
  );
}
