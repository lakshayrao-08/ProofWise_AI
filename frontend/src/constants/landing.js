export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
]

export const PROBLEM_POINTS = [
  {
    id: 'tampered-media',
    title: 'Altered receipts & edited photos',
    description:
      'Edited invoices and unclear photos make it hard for sellers to tell genuine damage from bad-faith claims during manual review.',
    tag: 'Fraud risk',
  },
  {
    id: 'inconsistent-proof',
    title: 'Incomplete evidence slows resolution',
    description:
      'Blurry photos, cropped labels, and missing order details lead to endless back-and-forth emails and delayed refunds.',
    tag: 'Evidence gap',
  },
  {
    id: 'binary-rules',
    title: 'Rigid rules hurt honest buyers',
    description:
      'Automatic pass/fail rules can reject legitimate claims without asking for one clearer photo or checking store policy context.',
    tag: 'Unfair rejects',
  },
  {
    id: 'black-box',
    title: 'Unexplained decisions erode trust',
    description:
      'When neither buyers nor sellers see why a claim was rejected, simple disputes turn into escalations and lost trust.',
    tag: 'No clarity',
  },
]

// Merged workflow + key capabilities (eliminates repetitive sections)
export const WORKFLOW_AND_FEATURES = [
  {
    step: '01',
    title: 'Submit claim',
    capability: 'Simple intake',
    description:
      'Buyers enter the order ID, refund amount in ₹, damage description, and product/packaging photos in one mobile-first form.',
    iconName: 'Upload',
  },
  {
    step: '02',
    title: 'Check evidence',
    capability: 'Photos, receipts & order details',
    description:
      'Bring submitted photos, invoice fields, and delivery dates together in one place so reviewers can spot missing details early.',
    iconName: 'ScanSearch',
  },
  {
    step: '03',
    title: 'Ask for more proof',
    capability: 'Guided follow-up checks',
    description:
      'When proof is unclear, request one targeted follow-up photo with a verification code instead of rejecting the buyer outright.',
    iconName: 'MessageSquareCheck',
  },
  {
    step: '04',
    title: 'Explain the decision',
    capability: 'Policy-grounded audit trail',
    description:
      'Record approvals, rejections, or human-review escalations with clear reasons, supporting evidence, and the store policy clause.',
    iconName: 'FileCheck2',
  },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'How it Works', href: '#how-it-works' },
      { label: 'Features', href: '#features' },
      { label: 'Why ProofWise', href: '#problem' },
    ],
  },
  {
    title: 'Workspaces',
    links: [
      { label: 'Try a Sample Claim', action: 'sample' },
      { label: 'Merchant Console', action: 'merchant' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Login', action: 'login' },
    ],
  },
]
