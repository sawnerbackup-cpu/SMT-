function Logo() {
  return (
    <svg width="220" height="44" viewBox="0 0 220 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Icon: water drop with treatment layers */}
      <g>
        {/* Outer drop shape */}
        <path
          d="M18 4 C18 4 6 16 6 24 C6 31.2 11.4 37 18 37 C24.6 37 30 31.2 30 24 C30 16 18 4 18 4Z"
          fill="url(#dropGrad)"
        />
        {/* Inner wave lines suggesting treatment layers */}
        <path d="M9 26 Q13 23 18 26 Q23 29 27 26" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M9 22 Q13 19 18 22 Q23 25 27 22" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        {/* Gear/cog overlay at bottom of drop */}
        <circle cx="18" cy="30" r="3.5" fill="rgba(255,255,255,0.25)" />
        <circle cx="18" cy="30" r="1.8" fill="rgba(255,255,255,0.7)" />
      </g>

      {/* Gradient definition */}
      <defs>
        <linearGradient id="dropGrad" x1="6" y1="4" x2="30" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4a90e2" />
          <stop offset="100%" stopColor="#1a6bbf" />
        </linearGradient>
      </defs>

      {/* Text: STP */}
      <text x="38" y="26" fontFamily="'Segoe UI', sans-serif" fontWeight="800" fontSize="20" fill="#ffffff" letterSpacing="1">
        STP
      </text>

      {/* Divider line */}
      <rect x="78" y="10" width="1.5" height="24" fill="#4a90e2" rx="1" />

      {/* Text: Solutions */}
      <text x="86" y="21" fontFamily="'Segoe UI', sans-serif" fontWeight="400" fontSize="10" fill="#a0b4cc" letterSpacing="0.5">
        CONSULTANCY &amp;
      </text>
      <text x="86" y="34" fontFamily="'Segoe UI', sans-serif" fontWeight="600" fontSize="11" fill="#4a90e2" letterSpacing="0.5">
        TURNKEY SOLUTIONS
      </text>
    </svg>
  )
}

export default Logo
