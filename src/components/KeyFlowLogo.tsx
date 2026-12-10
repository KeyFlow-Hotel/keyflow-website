interface KeyFlowLogoProps {
  darkText?: boolean;
}

export function KeyFlowLogo({ darkText = true }: KeyFlowLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 68" className="w-11 h-11 shrink-0">
        <rect x="4" y="4" width="60" height="60" rx="14" fill="#18181B" stroke="#D4AF37" strokeWidth="1.5" />
        <path
          d="M23 52 V28 A11 11 0 0 1 45 28 V52"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="39" cy="37" r="2.2" fill="#FDE047" />
        <path
          d="M30 23 A6 6 0 0 1 38 23"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`text-2xl font-bold tracking-tight ${darkText ? 'text-zinc-900' : 'text-white'}`}
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Key<span className="text-[#B48A1E]">Flow</span>
        </span>
        <span className="text-[10px] font-semibold tracking-[0.22em] text-zinc-500 mt-1">
          SMART HOTEL OPS
        </span>
      </div>
    </div>
  );
}