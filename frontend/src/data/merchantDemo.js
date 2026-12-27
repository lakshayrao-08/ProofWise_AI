export const MERCHANT_USER = {
  name: 'ProofWise Merchant Ops',
  initials: 'MO',
  storeName: 'Aura Retail India (Demo Store)',
  email: 'ops.demo@proofwise.local',
}

function makeDemoPhoto(title, subtitle, accent = '#2563eb', bg = '#f1f5f9') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <rect width="640" height="400" fill="${bg}"/>
    <rect x="24" y="24" width="592" height="352" rx="18" fill="#ffffff" stroke="${accent}" stroke-width="3" stroke-dasharray="10 8"/>
    <rect x="230" y="96" width="180" height="40" rx="20" fill="${accent}" fill-opacity="0.12"/>
    <text x="320" y="122" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="${accent}">DEMO PLACEHOLDER</text>
    <text x="320" y="198" text-anchor="middle" font-family="system-ui, sans-serif" font-size="23" font-weight="700" fill="#0a1628">${title}</text>
    <text x="320" y="234" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#475569">${subtitle}</text>
    <text x="320" y="308" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" fill="#64748b">Not a real authenticated photograph</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const INITIAL_MERCHANT_CLAIMS = [
  {
    id: 'PW-2026-3104',
    customer: 'Ananya Nair',
    customerEmail: 'ananya.demo@example.in',
    product: 'Sony WH-1000XM5 Headphones',
    category: 'Electronics',
    amountINR: 24990,
    submittedDate: '25 Dec 2026',
    status: 'Awaiting Human Review',
    orderInfo: {
      orderId: 'ORD-914208',
      purchaseDate: '19 Dec 2026',
      deliveryDate: '23 Dec 2026',
      paymentMethod: 'UPI (Demo)',
      returnWindow: '7 days from delivery',
    },
    damageDescription:
      'Left earcup hinge arrived cracked inside the protective case. Outer shipping box showed compression along one edge.',
    originalEvidence: {
      label: 'Initial product photo (left hinge)',
      uploadedAt: '25 Dec 2026, 11:12 AM',
      url: makeDemoPhoto('Initial Damage Photo', 'Left earcup hinge view · Submitted first', '#0a1628'),
    },
    challenge: {
      code: '4821',
      instructions:
        'Place code 4821 beside the left earcup hinge and take a well-lit close-up photo showing the serial label.',
      status: 'Submitted (DEMO)',
      followUpLabel: 'Follow-up photo with code 4821',
      followUpUploadedAt: '25 Dec 2026, 2:40 PM',
      followUpUrl: makeDemoPhoto('Follow-up Photo (Code 4821)', 'Close-up angle beside serial sticker', '#2563eb', '#eff6ff'),
    },
    investigationSummary: {
      verifiedFacts: [
        'Order ID ORD-914208 exists in sample demo records for ₹24,990.',
        'Claim was filed 2 days after the recorded delivery date (within the 7-day sample window).',
        'Customer uploaded both an initial photograph and a follow-up photo reference.',
      ],
      missingInfo: [
        'Carrier transit-damage inspection report is not attached in this demo.',
      ],
      contradictions: [],
      uncertainties: [
        'Automated image authenticity verification is not connected; human reviewer must inspect the photographs directly.',
        'Internal packaging cushion photo was not included in the initial upload.',
      ],
    },
    policy: {
      clause: 'Sample Policy §4.2 — Electronics Transit Damage',
      summary:
        'Full refund or replacement applies when damage is reported within 7 days of delivery with clear product and outer-box evidence.',
      conditions: [
        { label: 'Claim reported within 7 days of delivery', state: 'met' },
        { label: 'Valid order record matched in store system', state: 'met' },
        { label: 'Clear damage + follow-up angle reviewed by seller', state: 'pending' },
      ],
    },
    decision: null,
  },
  {
    id: 'PW-2026-3098',
    customer: 'Rohan Kulkarni',
    customerEmail: 'rohan.demo@example.in',
    product: 'Bosch 7kg Washing Machine Hose Kit',
    category: 'Home Appliances',
    amountINR: 3450,
    submittedDate: '24 Dec 2026',
    status: 'Pending Verification',
    orderInfo: {
      orderId: 'ORD-913044',
      purchaseDate: '16 Dec 2026',
      deliveryDate: '21 Dec 2026',
      paymentMethod: 'Credit Card (Demo)',
      returnWindow: '10 days from delivery',
    },
    damageDescription:
      'Inlet connector thread arrived stripped so it cannot tighten onto the tap valve.',
    originalEvidence: {
      label: 'Initial connector photo',
      uploadedAt: '24 Dec 2026, 4:05 PM',
      url: makeDemoPhoto('Initial Connector Photo', 'Connector thread reported stripped', '#0a1628'),
    },
    challenge: {
      code: '7394',
      instructions:
        'Write code 7394 on a slip beside the connector thread and capture a clear, straight-on photograph.',
      status: 'Awaiting customer upload (DEMO)',
      followUpLabel: null,
      followUpUploadedAt: null,
      followUpUrl: null,
    },
    investigationSummary: {
      verifiedFacts: [
        'Order ORD-913044 matches ₹3,450 demo purchase record.',
        'Claim submitted 3 days after recorded delivery date.',
      ],
      missingInfo: [
        'Customer has not uploaded the follow-up photograph with code 7394 yet.',
        'Close-up photo of connector threads in bright lighting is missing.',
      ],
      contradictions: [],
      uncertainties: [
        'Cannot assess thread wear vs. manufacturing defect from the sample placeholder record.',
      ],
    },
    policy: {
      clause: 'Sample Policy §3.4 — Spare Parts & Accessories',
      summary:
        'Defective fittings qualify for refund or exchange once defect visibility is confirmed within 10 days of delivery.',
      conditions: [
        { label: 'Reported within 10-day return window', state: 'met' },
        { label: 'Follow-up challenge photograph submitted', state: 'not_met' },
        { label: 'Seller inspection completed', state: 'pending' },
      ],
    },
    decision: null,
  },
  {
    id: 'PW-2026-3091',
    customer: 'Meera Iyer',
    customerEmail: 'meera.demo@example.in',
    product: 'Nike Pegasus 41 Running Shoes',
    category: 'Footwear',
    amountINR: 11895,
    submittedDate: '22 Dec 2026',
    status: 'Awaiting Human Review',
    orderInfo: {
      orderId: 'ORD-911580',
      purchaseDate: '12 Dec 2026',
      deliveryDate: '17 Dec 2026',
      paymentMethod: 'Debit Card (Demo)',
      returnWindow: '14 days from delivery',
    },
    damageDescription:
      'Outer box shows a different UK size sticker than what was ordered; left shoe stitching appears loose near the heel.',
    originalEvidence: {
      label: 'Initial shoe & heel stitching photo',
      uploadedAt: '22 Dec 2026, 9:48 AM',
      url: makeDemoPhoto('Initial Shoe Photo', 'Heel stitching & shoe view', '#0a1628'),
    },
    challenge: {
      code: '2156',
      instructions:
        'Place code 2156 next to the inside tongue size label and photograph both shoes together.',
      status: 'Submitted (DEMO)',
      followUpLabel: 'Follow-up size label photo (code 2156)',
      followUpUploadedAt: '22 Dec 2026, 1:15 PM',
      followUpUrl: makeDemoPhoto('Follow-up Size Label (2156)', 'Tongue label & pair comparison', '#2563eb', '#eff6ff'),
    },
    investigationSummary: {
      verifiedFacts: [
        'Demo order record lists UK 7; customer reports receiving UK 8 box sticker.',
        'Follow-up photo upload status is marked submitted in demo.',
      ],
      missingInfo: [
        'Warehouse dispatch scan weight log has not been synced yet.',
      ],
      contradictions: [
        'Demo note: customer description mentions UK 8 outer box while sample invoice screenshot shows UK 7.',
      ],
      uncertainties: [
        'Requires human verification to determine whether inner shoe tag matches box sticker.',
      ],
    },
    policy: {
      clause: 'Sample Policy §3.1 — Wrong Size / Variant Delivered',
      summary:
        'If the dispatched variant differs from the order confirmation, customers qualify for full refund or free replacement.',
      conditions: [
        { label: 'Reported within 14-day return window', state: 'met' },
        { label: 'Pair & size tag photo submitted', state: 'met' },
        { label: 'Warehouse mismatch confirmed by seller', state: 'pending' },
      ],
    },
    decision: null,
  },
  {
    id: 'PW-2026-3084',
    customer: 'Vikramaditya Rao',
    customerEmail: 'vikram.demo@example.in',
    product: 'Philips Air Fryer HD9200',
    category: 'Home Appliances',
    amountINR: 7499,
    submittedDate: '19 Dec 2026',
    status: 'Approved',
    orderInfo: {
      orderId: 'ORD-909871',
      purchaseDate: '10 Dec 2026',
      deliveryDate: '14 Dec 2026',
      paymentMethod: 'UPI (Demo)',
      returnWindow: '10 days from delivery',
    },
    damageDescription:
      'Delivered unit had a cracked front handle bezel right out of the sealed box.',
    originalEvidence: {
      label: 'Initial bezel damage photo',
      uploadedAt: '19 Dec 2026, 6:22 PM',
      url: makeDemoPhoto('Initial Handle Photo', 'Cracked front handle bezel', '#0a1628'),
    },
    challenge: {
      code: '6042',
      instructions:
        'Photograph the serial plate underneath the air fryer with code 6042 visible.',
      status: 'Submitted (DEMO)',
      followUpLabel: 'Follow-up serial plate photo (code 6042)',
      followUpUploadedAt: '19 Dec 2026, 7:10 PM',
      followUpUrl: makeDemoPhoto('Follow-up Serial Plate (6042)', 'Serial plate beside demo code', '#059669', '#ecfdf5'),
    },
    investigationSummary: {
      verifiedFacts: [
        'Claim submitted 5 days post-delivery (within 10-day demo policy window).',
        'Original and follow-up demo attachments were both recorded.',
      ],
      missingInfo: [],
      contradictions: [],
      uncertainties: [
        'Recorded as a sample approved demo claim — no real payout was processed.',
      ],
    },
    policy: {
      clause: 'Sample Policy §4.2 — Transit Damage Coverage',
      summary:
        'Visible transit breakage reported within 10 days with matching serial info is eligible for refund approval.',
      conditions: [
        { label: 'Reported within 10-day return window', state: 'met' },
        { label: 'Serial plate & damage photo provided', state: 'met' },
        { label: 'Final merchant confirmation', state: 'met' },
      ],
    },
    decision: {
      outcome: 'Approved',
      decidedAt: '20 Dec 2026, 10:30 AM',
      reviewer: 'Merchant Ops (Demo)',
      reason: 'Sample approval: evidence and serial plate details aligned with transit damage policy.',
      supportingEvidence: [
        'Initial bezel damage photo (demo)',
        'Follow-up serial plate photo with code 6042 (demo)',
        'Order record ORD-909871 matched',
      ],
      policyReference: 'Sample Policy §4.2 — Transit Damage Coverage',
      remainingUncertainties: 'Demo record only; no live bank refund executed.',
    },
  },
  {
    id: 'PW-2026-3077',
    customer: 'Siddharth Menon',
    customerEmail: 'sid.demo@example.in',
    product: 'Keychron K2 Mechanical Keyboard',
    category: 'Electronics',
    amountINR: 8499,
    submittedDate: '14 Dec 2026',
    status: 'Rejected',
    orderInfo: {
      orderId: 'ORD-904115',
      purchaseDate: '20 Nov 2026',
      deliveryDate: '25 Nov 2026',
      paymentMethod: 'Credit Card (Demo)',
      returnWindow: '7 days from delivery',
    },
    damageDescription:
      'Claiming missing USB-C cable and requesting a full product refund 19 days after delivery.',
    originalEvidence: {
      label: 'Initial box contents photo',
      uploadedAt: '14 Dec 2026, 3:18 PM',
      url: makeDemoPhoto('Initial Box Photo', 'Keyboard tray photographed', '#0a1628'),
    },
    challenge: {
      code: '9185',
      instructions:
        'Provide a photo of the outer box inner pouch and the purchase invoice date beside code 9185.',
      status: 'Not completed (DEMO)',
      followUpLabel: null,
      followUpUploadedAt: null,
      followUpUrl: null,
    },
    investigationSummary: {
      verifiedFacts: [
        'Sample delivery date (25 Nov 2026) is 19 days before submission (14 Dec 2026).',
      ],
      missingInfo: [
        'Follow-up pouch photo with code 9185 was not submitted.',
      ],
      contradictions: [
        'Full refund requested for a missing accessory outside the 7-day sample return window.',
      ],
      uncertainties: [
        'Customer may still appeal for a replacement cable via human support.',
      ],
    },
    policy: {
      clause: 'Sample Policy §4.5 — Return Window & Missing Accessories',
      summary:
        'Missing-item refund claims must be filed within 7 days of delivery; late requests may be redirected to warranty/cable support.',
      conditions: [
        { label: 'Reported within 7-day return window', state: 'not_met' },
        { label: 'Follow-up pouch photo submitted', state: 'not_met' },
        { label: 'Eligible for direct full refund', state: 'not_met' },
      ],
    },
    decision: {
      outcome: 'Rejected',
      decidedAt: '15 Dec 2026, 12:15 PM',
      reviewer: 'Merchant Ops (Demo)',
      reason:
        'Filed 19 days after recorded delivery, outside the 7-day sample return window for missing accessories. Customer may appeal for spare-cable assistance.',
      supportingEvidence: [
        'Recorded delivery date 25 Nov 2026 (demo)',
        'Initial box contents photo (demo)',
      ],
      policyReference: 'Sample Policy §4.5 — Return Window & Missing Accessories',
      remainingUncertainties: 'Accessory dispatch packing checklist not attached in demo.',
    },
  },
]

export const MERCHANT_STATUS_FILTERS = [
  'All',
  'Pending Verification',
  'Awaiting Human Review',
  'Approved',
  'Rejected',
]
