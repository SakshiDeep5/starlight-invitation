type Props = { className?: string; waving?: boolean; sleeping?: boolean };

export function TeddyBear({ className = "", waving = false, sleeping = false }: Props) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Teddy bear">
      <g fill="oklch(0.82 0.06 65)" stroke="oklch(0.55 0.07 55)" strokeWidth="3">
        <circle cx="62" cy="52" r="22" />
        <circle cx="138" cy="52" r="22" />
        <ellipse cx="100" cy="80" rx="56" ry="50" />
        <ellipse cx="100" cy="150" rx="52" ry="42" />
        <ellipse cx="42" cy="150" rx="19" ry="26" />
        <ellipse
          cx="158"
          cy="150"
          rx="19"
          ry="26"
          transform={waving ? "rotate(-35 158 150)" : undefined}
        >
          {waving && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="-25 158 150; -50 158 150; -25 158 150"
              dur="1.4s"
              repeatCount="indefinite"
            />
          )}
        </ellipse>
      </g>
      <circle cx="62" cy="52" r="10" fill="oklch(0.9 0.05 55)" />
      <circle cx="138" cy="52" r="10" fill="oklch(0.9 0.05 55)" />
      <ellipse cx="100" cy="92" rx="24" ry="18" fill="oklch(0.93 0.04 60)" />
      <ellipse cx="100" cy="86" rx="8" ry="6" fill="oklch(0.35 0.05 40)" />
      {sleeping ? (
        <g stroke="oklch(0.35 0.05 40)" strokeWidth="4" fill="none" strokeLinecap="round">
          <path d="M72 70q9 9 18 0" />
          <path d="M110 70q9 9 18 0" />
        </g>
      ) : (
        <g fill="oklch(0.35 0.05 40)">
          <circle cx="82" cy="68" r="5" />
          <circle cx="118" cy="68" r="5" />
        </g>
      )}
      <path
        d="M92 98q8 8 16 0"
        stroke="oklch(0.35 0.05 40)"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="100" cy="130" rx="14" ry="8" fill="oklch(0.86 0.09 320)" />
    </svg>
  );
}

export function PawIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <g fill="currentColor">
        <ellipse cx="32" cy="42" rx="16" ry="13" />
        <circle cx="14" cy="26" r="7" />
        <circle cx="26" cy="16" r="7.5" />
        <circle cx="40" cy="16" r="7.5" />
        <circle cx="51" cy="26" r="7" />
      </g>
    </svg>
  );
}
