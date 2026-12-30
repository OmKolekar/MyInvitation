interface RoyalCrestProps {
  monogram: string;
}

export function RoyalCrest({ monogram }: RoyalCrestProps) {
  return (
    <div className="hero-crest-wrap" aria-hidden="true">
      <svg
        width="132"
        height="132"
        viewBox="0 0 132 132"
        role="img"
        aria-label={monogram}
      >
        <defs>
          <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E2AE" />
            <stop offset="50%" stopColor="#C99E46" />
            <stop offset="100%" stopColor="#9A7225" />
          </linearGradient>
        </defs>
        <circle
          cx="66"
          cy="66"
          r="60"
          fill="#3D0912"
          stroke="url(#crestGold)"
          strokeWidth="2.5"
        />
        <circle
          cx="66"
          cy="66"
          r="51"
          fill="none"
          stroke="#E8C97A"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          d="M52 24 L59 14 L66 22 L73 14 L80 24 Z"
          fill="url(#crestGold)"
        />
        <path
          d="M36 96 Q66 112 96 96"
          fill="none"
          stroke="url(#crestGold)"
          strokeWidth="1.6"
        />
        <text
          x="66"
          y="74"
          textAnchor="middle"
          fill="#F5E2AE"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="28"
          fontWeight="700"
          letterSpacing="2"
        >
          {monogram}
        </text>
      </svg>
    </div>
  );
}
