const VARIANTS = {
  primary:
    'bg-electric-600 text-white shadow-sm shadow-electric-600/25 hover:bg-electric-700 active:scale-[0.98] focus-visible:outline-electric-500',
  navy:
    'bg-navy-900 text-white shadow-sm hover:bg-navy-800 active:scale-[0.98] focus-visible:outline-navy-900',
  secondary:
    'bg-white text-navy-900 border border-slate-200 shadow-xs hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] focus-visible:outline-electric-500',
  ghostDark:
    'bg-white/10 text-white border border-white/20 backdrop-blur-sm hover:bg-white/15 active:scale-[0.98] focus-visible:outline-white',
  ghost:
    'text-slate-700 hover:text-navy-900 hover:bg-slate-100 focus-visible:outline-electric-500',
  ghostLight:
    'text-slate-200 hover:text-white hover:bg-white/10 focus-visible:outline-white',
}

const SIZES = {
  sm: 'px-3.5 py-2 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3.5 text-[0.9375rem] rounded-xl gap-2',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
