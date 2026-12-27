export function Logo({ dark = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl ring-1 ${
          dark
            ? 'bg-lime text-forest-deep ring-lime/40'
            : 'bg-forest text-white ring-forest/15'
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2.75L4.5 5.9v5.35c0 5.05 3.2 9.45 7.5 10.75 4.3-1.3 7.5-5.7 7.5-10.75V5.9L12 2.75Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M8.75 12.15l2.2 2.2 4.35-4.7"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`text-[1.0625rem] font-bold tracking-tight ${
          dark ? 'text-white' : 'text-charcoal'
        }`}
      >
        ProofWise{' '}
        <span className={dark ? 'text-lime' : 'text-forest'}>AI</span>
      </span>
    </span>
  )
}
