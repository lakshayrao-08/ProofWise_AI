// Sample claim previews for the landing page visual (clearly marked DEMO — no fabricated scores)
export const SAMPLE_CLAIMS = [
  {
    id: 'PW-48219',
    tabLabel: 'Damaged Item',
    item: 'Barista Compact Espresso Machine',
    amount: '₹12,499',
    submittedAgo: 'Demo sample',
    status: 'Approved (DEMO)',
    statusTone: 'emerald',
    policyRef: 'Sample Policy §4.2 — Transit Damage',
    decision: 'Approve Refund (DEMO)',
    evidence: [
      { label: 'Product damage photo', type: 'Photo', note: 'Attached', passed: true },
      { label: 'Order invoice details', type: 'Order', note: 'Matched order ID', passed: true },
      { label: 'Delivery window check', type: 'Date', note: 'Within 7 days', passed: true },
    ],
    followUpNote: 'No extra proof needed in this sample scenario.',
    explanation:
      'Sample outcome: submitted details match the order record within the return window.',
  },
  {
    id: 'PW-48263',
    tabLabel: 'Needs Proof',
    item: 'Wireless Headphones (Pro)',
    amount: '₹8,990',
    submittedAgo: 'Demo sample',
    status: 'Ask for more proof',
    statusTone: 'blue',
    policyRef: 'Sample Policy §3.1 — SKU Mismatch',
    decision: 'Request Follow-Up Photo',
    evidence: [
      { label: 'Front box photo', type: 'Photo', note: 'Label unclear', passed: false },
      { label: 'Order invoice details', type: 'Order', note: 'Matched order ID', passed: true },
      { label: 'Delivery confirmation', type: 'Date', note: 'Recorded', passed: true },
    ],
    followUpNote: 'Ask for more proof: upload a clear photo of the side-box serial sticker.',
    explanation:
      'Sample outcome: one extra photo resolves the missing label detail instead of rejecting.',
  },
  {
    id: 'PW-48305',
    tabLabel: 'Human Review',
    item: 'Smart Fitness Watch (Gen 5)',
    amount: '₹14,999',
    submittedAgo: 'Demo sample',
    status: 'Human Review',
    statusTone: 'amber',
    policyRef: 'Sample Policy §6.4 — Manual Review',
    decision: 'Escalate to Seller Ops',
    evidence: [
      { label: 'Screen damage photo', type: 'Photo', note: 'Needs review', passed: false },
      { label: 'Receipt details', type: 'Order', note: 'Date mismatch', passed: false },
      { label: 'Outer box photo', type: 'Photo', note: 'Missing', passed: false },
    ],
    followUpNote: 'Sent to a human reviewer with clear notes on missing items.',
    explanation:
      'Sample outcome: no automated rejection — escalated for fair manual verification.',
  },
]
