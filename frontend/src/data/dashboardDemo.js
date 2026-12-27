export const DEMO_USER = {
  name: 'Ragashree V.',
  initials: 'RV',
  role: 'Customer Account (Demo)',
  email: 'ragashree.demo@proofwise.local',
}

export const DASHBOARD_NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'claims', label: 'My Claims', icon: 'FileText' },
  { id: 'submit', label: 'Submit Claim', icon: 'PlusCircle' },
  { id: 'verification', label: 'Verification', icon: 'ShieldCheck' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
  { id: 'profile', label: 'Profile', icon: 'User' },
]

// Realistic sample claims clearly marked as demo data (no backend connection yet)
export const DEMO_CLAIMS = [
  {
    id: 'PW-2026-1048',
    orderId: 'ORD-884192',
    product: 'Sony WH-1000XM5 Headphones',
    category: 'Electronics',
    reason: 'Transit damage on left earcup hinge',
    submittedDate: '24 Dec 2026',
    amountINR: 24990,
    status: 'Awaiting Verification',
    summary:
      'Additional photo of the outer box label and serial number has been requested before final review.',
    evidence: [
      { label: 'Headphone hinge photo (front)', status: 'Uploaded (demo)' },
      { label: 'Order invoice PDF', status: 'Uploaded (demo)' },
      { label: 'Side-box serial sticker photo', status: 'Requested' },
    ],
  },
  {
    id: 'PW-2026-1043',
    orderId: 'ORD-881045',
    product: 'Philips Air Fryer HD9200',
    category: 'Home Appliances',
    reason: 'Incorrect colour variant delivered',
    submittedDate: '21 Dec 2026',
    amountINR: 7499,
    status: 'Approved',
    summary:
      'Demo claim marked approved after product and invoice details matched the original order record.',
    evidence: [
      { label: 'Delivered product photo', status: 'Uploaded (demo)' },
      { label: 'Courier packing slip', status: 'Uploaded (demo)' },
    ],
  },
  {
    id: 'PW-2026-1039',
    orderId: 'ORD-879320',
    product: 'Nike Pegasus 41 Running Shoes',
    category: 'Footwear',
    reason: 'Sole stitching defect observed on arrival',
    submittedDate: '18 Dec 2026',
    amountINR: 11895,
    status: 'Under Review',
    summary:
      'Claim is currently placed in the demo review queue for manual inspection.',
    evidence: [
      { label: 'Close-up stitching photo', status: 'Uploaded (demo)' },
      { label: 'Shoe box size label', status: 'Uploaded (demo)' },
    ],
  },
  {
    id: 'PW-2026-1031',
    orderId: 'ORD-876114',
    product: 'Logitech MX Master 3S Mouse',
    category: 'Accessories',
    reason: 'Scroll wheel unresponsive out of box',
    submittedDate: '12 Dec 2026',
    amountINR: 8995,
    status: 'Approved',
    summary:
      'Demo refund approved under standard defective-on-arrival policy criteria.',
    evidence: [
      { label: 'Unboxed product photo', status: 'Uploaded (demo)' },
      { label: 'GST invoice receipt', status: 'Uploaded (demo)' },
    ],
  },
  {
    id: 'PW-2026-1025',
    orderId: 'ORD-873008',
    product: 'Borosil Glass Storage Set (6 Pc)',
    category: 'Kitchen',
    reason: 'Two lids arrived cracked during shipping',
    submittedDate: '08 Dec 2026',
    amountINR: 1849,
    status: 'Awaiting Verification',
    summary:
      'Waiting for a clear photo of the shipping carton corner to complete evidence intake.',
    evidence: [
      { label: 'Damaged lid photo', status: 'Uploaded (demo)' },
      { label: 'Shipping carton corner photo', status: 'Requested' },
    ],
  },
  {
    id: 'PW-2026-1019',
    orderId: 'ORD-869512',
    product: 'Keychron K2 Mechanical Keyboard',
    category: 'Electronics',
    reason: 'Missing USB-C cable inside box',
    submittedDate: '03 Dec 2026',
    amountINR: 8499,
    status: 'Under Review',
    summary:
      'Evidence uploaded; awaiting reviewer confirmation against dispatch checklist.',
    evidence: [
      { label: 'Box contents photo', status: 'Uploaded (demo)' },
      { label: 'Order summary screenshot', status: 'Uploaded (demo)' },
    ],
  },
]

// Covers the 4 core activity events clearly marked as demo entries
export const DEMO_ACTIVITIES = [
  {
    id: 'act-1',
    type: 'submitted',
    title: 'Claim submitted',
    description: 'PW-2026-1048 submitted for Sony WH-1000XM5 Headphones (₹24,990).',
    time: 'Today, 10:14 AM',
  },
  {
    id: 'act-2',
    type: 'evidence_requested',
    title: 'Additional evidence requested',
    description: 'Clear photo of the side-box serial sticker requested for PW-2026-1048.',
    time: 'Today, 10:28 AM',
  },
  {
    id: 'act-3',
    type: 'evidence_uploaded',
    title: 'Evidence uploaded',
    description: 'Box contents photo added to claim PW-2026-1019.',
    time: 'Yesterday, 6:42 PM',
  },
  {
    id: 'act-4',
    type: 'decision_updated',
    title: 'Decision updated',
    description: 'Claim PW-2026-1043 status updated to Approved (demo record).',
    time: '21 Dec 2026, 4:05 PM',
  },
]

export const DEMO_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Evidence requested on PW-2026-1048',
    detail: 'Please attach the side-box serial sticker photo (demo notice).',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Claim PW-2026-1043 approved',
    detail: 'Philips Air Fryer HD9200 refund marked Approved in demo data.',
    time: '5 days ago',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'PW-2026-1039 moved to Under Review',
    detail: 'Stitching defect evidence received for Nike Pegasus 41.',
    time: '8 days ago',
    unread: false,
  },
]

export const PLACEHOLDER_PAGES = {
  submit: {
    title: 'Submit a Claim',
    statusLabel: 'Not implemented yet',
    description:
      'The interactive claim submission form, order lookup, and evidence upload flow will be built here next and connected to backend APIs when available.',
    plannedItems: [
      'Order ID selection and refund reason picker',
      'Image and PDF receipt evidence upload',
      'Guided checklist before submitting a claim',
    ],
  },
  verification: {
    title: 'Verification',
    statusLabel: 'Not implemented yet',
    description:
      'This workspace will display pending evidence requests, follow-up prompts, and verification checklists once backend verification services are integrated.',
    plannedItems: [
      'Action-needed list for claims awaiting additional evidence',
      'Follow-up challenge upload panel',
      'Policy-referenced review notes (when backend is ready)',
    ],
  },
  settings: {
    title: 'Settings',
    statusLabel: 'Appearance active · Backend preferences pending',
    description:
      'Switch between Light Mode and Dark Mode below. Notification preferences, privacy controls, and workspace display options will persist once backend APIs are connected.',
    plannedItems: [
      'Email and in-app claim update preferences',
      'Security and session controls',
      'Export and data retention options',
    ],
  },
  profile: {
    title: 'Profile',
    statusLabel: 'Connected via Supabase Auth',
    description:
      'Your account details below come directly from your signed-in Supabase Auth session. Profile editing will be enabled once backend profile storage is connected.',
    plannedItems: [
      'Edit display name and contact details',
      'Linked order accounts',
      'Password and sign-in management',
    ],
  },
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatINR(amount) {
  return inrFormatter.format(amount)
}
