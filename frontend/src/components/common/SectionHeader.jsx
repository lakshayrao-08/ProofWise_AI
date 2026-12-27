export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-sm font-semibold ${
            dark
              ? 'border-electric-400/35 bg-electric-500/15 text-electric-100'
              : 'border-electric-200 bg-electric-50 text-electric-700'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              dark ? 'bg-electric-300' : 'bg-electric-600'
            }`}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base leading-relaxed ${
            dark ? 'text-slate-200' : 'text-slate-700'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
