interface NireonLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

/**
 * Bespoke horizontal lockup for Nireon Group (100% transparent background).
 * - Custom Page-to-Screen architectural emblem: open book page seamlessly
 *   folding into a widescreen 16:9 cinema frame with precision strokes.
 * - Typography: Cormorant Garamond SemiBold ("NIREON") + Plus Jakarta Sans ("GROUP · FILM & TELEVISION RIGHTS").
 * - Adapts automatically between Black/Dark (#0A0A0A) and White/Light (#FFFFFF / #F8F8F8) surfaces.
 */
export function NireonLogo({ variant = "dark", compact = false }: NireonLogoProps) {
  const isDark = variant === "dark";
  const emblemStroke = isDark ? "#B8203B" : "#9E1B32";
  const innerApertureStroke = isDark ? "#C92A46" : "#9E1B32";
  const primaryTitleColor = isDark ? "#FFFFFF" : "#0A0A0A";
  const groupLabelColor = isDark ? "#E5E5E5" : "#333333";
  const descriptorColor = isDark ? "#E2E2E2" : "#333333";
  const separatorColor = isDark ? "#B8203B" : "#9E1B32";

  return (
    <span className="inline-flex items-center gap-3.5 bg-transparent select-none">
      {/* Page-to-Screen Architectural Emblem */}
      <svg
        viewBox="0 0 60 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={
          compact
            ? "h-8 w-12 shrink-0"
            : "h-9 w-[54px] shrink-0 md:h-10 md:w-[60px]"
        }
      >
        {/* Left open book page curving smoothly from the central spine */}
        <path
          d="M5 31.5C11 28.8 18 28.8 24.5 31V9C18 6.8 11 6.8 5 9.5V31.5Z"
          stroke={emblemStroke}
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle inner folio contours on the book page */}
        <path
          d="M9.5 14.5C13.8 13.1 18.2 13.2 21.5 14.2"
          stroke={emblemStroke}
          strokeWidth="1.35"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <path
          d="M9.5 20.5C13.8 19.1 18.2 19.2 21.5 20.2"
          stroke={emblemStroke}
          strokeWidth="1.35"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />

        {/* Widescreen 16:9 cinema frame extending seamlessly from the book spine */}
        <path
          d="M24.5 9H55V31H24.5"
          stroke={emblemStroke}
          strokeWidth="1.85"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Inner widescreen projection aperture */}
        <rect
          x="29.5"
          y="13.5"
          width="20.5"
          height="13"
          stroke={innerApertureStroke}
          strokeWidth="1.35"
          strokeOpacity="0.82"
        />
      </svg>

      {/* Horizontal Wordmark Lockup */}
      <span className="flex flex-col items-start text-left leading-none">
        <span
          className={
            compact
              ? "text-[1.35rem] font-semibold tracking-[0.25em] uppercase"
              : "text-[1.45rem] font-semibold tracking-[0.26em] uppercase md:text-[1.72rem]"
          }
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            color: primaryTitleColor,
          }}
        >
          NIREON
        </span>

        <span
          className="mt-1 flex items-center gap-2 uppercase"
          style={{
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          }}
        >
          <span
            className="text-[0.625rem] font-medium tracking-[0.32em] md:text-[0.6875rem]"
            style={{ color: groupLabelColor }}
          >
            GROUP
          </span>
          <span
            aria-hidden="true"
            className="hidden h-1 w-1 rounded-full sm:inline-block"
            style={{ backgroundColor: separatorColor }}
          />
          <span
            className="hidden text-[0.5625rem] font-medium tracking-[0.2em] sm:inline-block md:text-[0.625rem]"
            style={{ color: descriptorColor }}
          >
            FILM &amp; TELEVISION RIGHTS
          </span>
        </span>
      </span>
    </span>
  );
}
