export function VerificationArtwork() {
  return (
    <div className="flex items-center justify-center">
      <svg
        viewBox="0 0 360 360"
        fill="none"
        aria-hidden="true"
        className="w-full max-w-[320px] select-none"
      >
        {/* Outer architectural rings */}
        <circle
          cx="180"
          cy="180"
          r="156"
          stroke="#F7F7F2"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
        <circle
          cx="180"
          cy="180"
          r="118"
          stroke="#C8E36A"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle
          cx="180"
          cy="180"
          r="80"
          stroke="#F7F7F2"
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {/* Delicate orbital verification arc */}
        <path
          d="M180 62 A118 118 0 0 1 293 214"
          stroke="#C8E36A"
          strokeOpacity="0.85"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Layered evidence frame planes */}
        <rect
          x="118"
          y="108"
          width="110"
          height="138"
          rx="14"
          fill="#171A18"
          fillOpacity="0.45"
          stroke="#F7F7F2"
          strokeOpacity="0.12"
          strokeWidth="1"
          transform="rotate(-7 173 177)"
        />
        <rect
          x="130"
          y="112"
          width="112"
          height="140"
          rx="14"
          fill="#173D2B"
          stroke="#F7F7F2"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />

        {/* Clean abstract evidence lines */}
        <line x1="154" y1="186" x2="218" y2="186" stroke="#F7F7F2" strokeOpacity="0.28" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="154" y1="202" x2="204" y2="202" stroke="#F7F7F2" strokeOpacity="0.18" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="154" y1="218" x2="188" y2="218" stroke="#C8E36A" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" />

        {/* Focal verified shield check */}
        <circle cx="186" cy="148" r="18" fill="#C8E36A" fillOpacity="0.14" stroke="#C8E36A" strokeWidth="1.5" />
        <path
          d="M178.5 148.5l5 5 10-10.5"
          stroke="#C8E36A"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Quiet anchor nodes */}
        <circle cx="180" cy="62" r="3.5" fill="#C8E36A" />
        <circle cx="293" cy="214" r="3" fill="#F7F7F2" fillOpacity="0.55" />
        <circle cx="62" cy="180" r="2.5" fill="#F7F7F2" fillOpacity="0.3" />
      </svg>
    </div>
  )
}
