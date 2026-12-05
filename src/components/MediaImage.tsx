import { useState } from "react";
import { BookOpen } from "lucide-react";

interface MediaImageProps {
  src?: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  fallbackTitle?: string;
}

export function MediaImage({
  src,
  alt,
  className = "h-full w-full object-cover",
  loading = "lazy",
  fallbackTitle,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const initials = (fallbackTitle || alt || "NG")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A0A0A] via-[#141414] to-[#1F1F1F] p-4 text-center text-white"
      >
        <BookOpen className="mb-2 h-5 w-5 text-[#C92A46]" aria-hidden="true" />
        <span className="font-serif text-xl tracking-wider text-white">
          {initials || "NG"}
        </span>
        {fallbackTitle && (
          <span className="mt-2 line-clamp-2 text-[11px] leading-snug text-[#E2E2E2]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
