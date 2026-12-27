const STATUS_STYLES = {
  Approved: 'text-forest bg-lime-soft/75 border-forest/15',
  'Awaiting Verification': 'text-charcoal bg-ivory-muted border-stone-line',
  'Pending Verification': 'text-charcoal bg-ivory-muted border-stone-line',
  'Under Verification': 'text-charcoal bg-ivory-muted border-stone-line',
  'Awaiting Human Review': 'text-[#6B5416] bg-[#F7F1DF] border-[#E3D3A6]',
  'Under Review': 'text-[#6B5416] bg-[#F7F1DF] border-[#E3D3A6]',
  Rejected: 'text-[#7F3226] bg-[#F7E8E5] border-[#E4C2BC]',
}

const STATUS_DOTS = {
  Approved: 'bg-forest',
  'Awaiting Verification': 'bg-lime ring-1 ring-forest/30',
  'Pending Verification': 'bg-lime ring-1 ring-forest/30',
  'Under Verification': 'bg-lime ring-1 ring-forest/30',
  'Awaiting Human Review': 'bg-[#B08A22]',
  'Under Review': 'bg-[#B08A22]',
  Rejected: 'bg-[#9A4A3C]',
}

export function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || 'text-charcoal bg-ivory-muted border-stone-line'
  const dot = STATUS_DOTS[status] || 'bg-muted-light'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-0.5 text-sm font-medium whitespace-nowrap ${style}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
      {status}
    </span>
  )
}
