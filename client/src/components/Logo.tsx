export function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 200 48"
      width={size * 4.2}
      height={size}
      className={className}
      aria-label="Studio Patate"
      fill="none"
    >
      {/* Potato icon */}
      <g transform="translate(2, 4)">
        <path
          d="M20 2c-7.5 0-14 5.5-15.5 13-1 5.5 1.5 11.5 6 14.5 3 2 6.5 3 10 2.8 4-.3 7.5-2.5 10-5.5 3.5-4.5 3.8-10.5 1.5-15.5C29.5 6.5 25 2 20 2z"
          fill="hsl(24, 85%, 48%)"
        />
        <circle cx="14" cy="14" r="2" fill="hsl(24, 70%, 38%)" opacity="0.5"/>
        <circle cx="24" cy="18" r="1.6" fill="hsl(24, 70%, 38%)" opacity="0.4"/>
        <circle cx="17" cy="24" r="1.3" fill="hsl(24, 70%, 38%)" opacity="0.35"/>
        {/* Small sprout / leaf */}
        <path
          d="M18 4c-1-2.5 0-4 2-3.5s2.5 2 1.5 3.5"
          stroke="hsl(120, 35%, 40%)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      {/* Text: Studio */}
      <text
        x="50"
        y="22"
        fontFamily="'DM Sans', sans-serif"
        fontSize="16"
        fontWeight="500"
        fill="currentColor"
        letterSpacing="0.08em"
      >
        STUDIO
      </text>
      {/* Text: Patate */}
      <text
        x="50"
        y="42"
        fontFamily="'DM Sans', sans-serif"
        fontSize="20"
        fontWeight="700"
        fill="hsl(24, 85%, 48%)"
        letterSpacing="0.02em"
      >
        PATATE
      </text>
    </svg>
  );
}

export function LogoIcon({ className = "", size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      aria-label="Studio Patate"
      fill="none"
    >
      <path
        d="M20 2c-7.5 0-14 5.5-15.5 13-1 5.5 1.5 11.5 6 14.5 3 2 6.5 3 10 2.8 4-.3 7.5-2.5 10-5.5 3.5-4.5 3.8-10.5 1.5-15.5C29.5 6.5 25 2 20 2z"
        fill="hsl(24, 85%, 48%)"
      />
      <circle cx="14" cy="14" r="2" fill="hsl(24, 70%, 38%)" opacity="0.5"/>
      <circle cx="24" cy="18" r="1.6" fill="hsl(24, 70%, 38%)" opacity="0.4"/>
      <circle cx="17" cy="24" r="1.3" fill="hsl(24, 70%, 38%)" opacity="0.35"/>
      <path
        d="M18 4c-1-2.5 0-4 2-3.5s2.5 2 1.5 3.5"
        stroke="hsl(120, 35%, 40%)"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
