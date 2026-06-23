import Link from "next/link";

function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect width="44" height="44" rx="11" fill="#1d40b8" />
      {/* Document shape */}
      <path
        d="M13 11h13l6 6v16H13V11z"
        fill="rgba(255,255,255,0.12)"
        stroke="white"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Corner fold */}
      <path
        d="M26 11v6h6"
        stroke="white"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Upward launch arrow */}
      <path
        d="M22 28v-9"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18 23l4-4 4 4"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LogoWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`select-none font-bold tracking-tight text-slate-900 ${className}`}>
      Launch<span className="text-brand-700">Forge</span>
    </span>
  );
}

interface LogoProps {
  href?: string;
  className?: string;
  iconSize?: string;
  textSize?: string;
}

export function Logo({ href = "/", className = "", iconSize, textSize = "text-lg" }: LogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={iconSize} />
      <LogoWordmark className={textSize} />
    </span>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
