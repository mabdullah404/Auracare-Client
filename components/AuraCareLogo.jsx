import { cn } from "@/lib/utils";

/**
 * Refined 1-Color Monochrome Brand Emblem & Wordmark for AuraCare
 * Sculptural clinical squircle + layered radiant aura halo + geometric cross-pulse motif.
 * Rendered strictly in currentColor (Deep Clinical Teal #0D9488 / #14B8A6).
 */
export function AuraCareLogo({ className = "", showWordmark = true, size = 36 }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none group", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#0D9488] dark:text-[#14B8A6] shrink-0 transition-transform duration-300 group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        {/* Outer soft aura glow fill */}
        <rect
          x="3"
          y="3"
          width="38"
          height="38"
          rx="12.5"
          fill="currentColor"
          fillOpacity="0.1"
        />
        {/* Crisp outer squircle stroke */}
        <rect
          x="3.75"
          y="3.75"
          width="36.5"
          height="36.5"
          rx="12"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="1.5"
        />
        {/* Inner solid clinical squircle core */}
        <rect
          x="8"
          y="8"
          width="28"
          height="28"
          rx="8.5"
          fill="currentColor"
        />
        {/* Sculpted medical cross vertical pillar */}
        <rect
          x="19.6"
          y="13.5"
          width="4.8"
          height="17"
          rx="2.4"
          fill="white"
          className="dark:fill-[#0B1120]"
        />
        {/* Sculpted medical cross horizontal bar */}
        <rect
          x="13.5"
          y="19.6"
          width="17"
          height="4.8"
          rx="2.4"
          fill="white"
          className="dark:fill-[#0B1120]"
        />
        {/* Subtle clinical heartbeat center notch */}
        <circle
          cx="22"
          cy="22"
          r="1.45"
          fill="currentColor"
        />
        {/* Radiant Aura Sparkle Accent (top-right) */}
        <path
          d="M35.5 5.2L36.35 7.65L38.8 8.5L36.35 9.35L35.5 11.8L34.65 9.35L32.2 8.5L34.65 7.65L35.5 5.2Z"
          fill="currentColor"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-heading text-[22px] font-bold tracking-[-0.035em] text-slate-900 dark:text-white flex items-baseline">
            <span>Aura</span>
            <span className="font-extrabold text-[#0D9488] dark:text-[#14B8A6]">Care</span>
            <span
              className="ml-0.5 inline-block w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-[#14B8A6]"
              aria-hidden="true"
            />
          </span>
        </span>
      )}
    </span>
  );
}
