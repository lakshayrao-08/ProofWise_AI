import { useState } from 'react'
import { ArrowRight, IndianRupee, Info, Sparkles } from 'lucide-react'
import { ImageUploadField } from './ImageUploadField'

const CATEGORIES = [
  'Electronics',
  'Home Appliances',
  'Footwear',
  'Accessories',
  'Kitchen',
  'Apparel',
  'Other',
]

function createSampleSvgDataUrl(label, accent) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <rect width="640" height="400" fill="#f1f5f9"/>
    <rect x="24" y="24" width="592" height="352" rx="20" fill="#ffffff" stroke="${accent}" stroke-width="4" stroke-dasharray="10 8"/>
    <text x="320" y="185" text-anchor="middle" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="#0a1628">${label}</text>
    <text x="320" y="222" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#475569">Sample DEMO placeholder image</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export function SubmitClaimScreen({ onSubmit }) {
  const [orderId, setOrderId] = useState('')
  const [productName, setProductName] = useState('')
  const [category, setCategory] = useState('Electronics')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [productPhoto, setProductPhoto] = useState(null)
  const [packagingPhoto, setPackagingPhoto] = useState(null)
  const [errors, setErrors] = useState({})

  const handleFillSample = () => {
    setOrderId('ORD-885420')
    setProductName('JBL Tune 770NC Wireless Headphones')
    setCategory('Electronics')
    setAmount('6499')
    setDescription(
      'Right earcup swivel joint arrived cracked inside the box. The inner cardboard tray also had a noticeable dent on one corner.'
    )
    setProductPhoto({
      name: 'demo-product-damage.svg',
      sizeKB: 12,
      url: createSampleSvgDataUrl('Product Photograph (DEMO)', '#2563eb'),
    })
    setPackagingPhoto({
      name: 'demo-packaging-box.svg',
      sizeKB: 10,
      url: createSampleSvgDataUrl('Packaging Photograph (DEMO)', '#0a1628'),
    })
    setErrors({})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}

    if (!orderId.trim()) nextErrors.orderId = 'Please enter your Order ID.'
    if (!productName.trim()) nextErrors.productName = 'Please enter the product name.'
    if (!category) nextErrors.category = 'Please choose a product category.'

    const parsedAmount = Number(amount)
    if (!amount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Enter a valid refund amount in ₹ greater than 0.'
    }

    if (description.trim().length < 15) {
      nextErrors.description = 'Please describe the damage in at least 15 characters.'
    }

    if (!productPhoto) {
      nextErrors.productPhoto = 'Please upload a photograph of the product.'
    }

    if (!packagingPhoto) {
      nextErrors.packagingPhoto = 'Please upload a photograph of the packaging.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSubmit({
      orderId: orderId.trim(),
      productName: productName.trim(),
      category,
      amountINR: Math.round(parsedAmount),
      description: description.trim(),
      productPhoto,
      packagingPhoto,
    })
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
        <span className="text-sm font-medium text-forest">
          Step 1 · Demo
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal">
          Submit Claim
        </h1>
        <p className="mt-1 text-base text-muted-light">
          Enter your order details and attach clear photographs.
        </p>
        </div>

        <button
          type="button"
          onClick={handleFillSample}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-100 sm:self-center"
        >
          <Sparkles className="h-4.5 w-4.5 text-electric-600" />
          Fill sample details
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-7" noValidate>
        <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-electric-600" />
          <span>
            Local demo only: photos stay inside your browser session and are not uploaded to a backend or genuinely authenticated.
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Order ID */}
          <div>
            <label htmlFor="claim-order-id" className="block text-sm font-semibold text-navy-900">
              Order ID <span className="text-red-600">*</span>
            </label>
            <input
              id="claim-order-id"
              type="text"
              value={orderId}
              onChange={(e) => {
                setOrderId(e.target.value)
                if (errors.orderId) setErrors((prev) => ({ ...prev, orderId: '' }))
              }}
              placeholder="e.g. ORD-885420"
              className={`mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-500 focus:ring-2 focus:outline-none ${
                errors.orderId
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-300 focus:border-electric-500 focus:ring-electric-500/20'
              }`}
            />
            {errors.orderId && (
              <p className="mt-1.5 text-sm font-medium text-red-700" role="alert">
                {errors.orderId}
              </p>
            )}
          </div>

          {/* Product Category */}
          <div>
            <label htmlFor="claim-category" className="block text-sm font-semibold text-navy-900">
              Product category <span className="text-red-600">*</span>
            </label>
            <select
              id="claim-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-electric-500 focus:ring-2 focus:ring-electric-500/20 focus:outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Product Name */}
          <div>
            <label htmlFor="claim-product-name" className="block text-sm font-semibold text-navy-900">
              Product name <span className="text-red-600">*</span>
            </label>
            <input
              id="claim-product-name"
              type="text"
              value={productName}
              onChange={(e) => {
                setProductName(e.target.value)
                if (errors.productName) setErrors((prev) => ({ ...prev, productName: '' }))
              }}
              placeholder="e.g. JBL Tune 770NC Headphones"
              className={`mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-500 focus:ring-2 focus:outline-none ${
                errors.productName
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                  : 'border-slate-300 focus:border-electric-500 focus:ring-electric-500/20'
              }`}
            />
            {errors.productName && (
              <p className="mt-1.5 text-sm font-medium text-red-700" role="alert">
                {errors.productName}
              </p>
            )}
          </div>

          {/* Refund Amount in ₹ */}
          <div>
            <label htmlFor="claim-amount" className="block text-sm font-semibold text-navy-900">
              Refund amount in ₹ <span className="text-red-600">*</span>
            </label>
            <div className="relative mt-2">
              <IndianRupee
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                id="claim-amount"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }))
                }}
                placeholder="6499"
                className={`w-full rounded-xl border py-2.5 pr-3.5 pl-9 font-mono text-sm text-navy-900 placeholder:text-slate-500 focus:ring-2 focus:outline-none ${
                  errors.amount
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-slate-300 focus:border-electric-500 focus:ring-electric-500/20'
                }`}
              />
            </div>
            {errors.amount && (
              <p className="mt-1.5 text-sm font-medium text-red-700" role="alert">
                {errors.amount}
              </p>
            )}
          </div>
        </div>

        {/* Description of Damage */}
        <div>
          <label htmlFor="claim-description" className="block text-sm font-semibold text-navy-900">
            Description of damage <span className="text-red-600">*</span>
          </label>
          <textarea
            id="claim-description"
            rows={4}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value)
              if (errors.description) setErrors((prev) => ({ ...prev, description: '' }))
            }}
            placeholder="Describe what arrived damaged, missing, or incorrect..."
            className={`mt-2 w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed text-navy-900 placeholder:text-slate-500 focus:ring-2 focus:outline-none ${
              errors.description
                ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                : 'border-slate-300 focus:border-electric-500 focus:ring-electric-500/20'
            }`}
          />
          {errors.description ? (
            <p className="mt-1.5 text-sm font-medium text-red-700" role="alert">
              {errors.description}
            </p>
          ) : (
            <p className="mt-1.5 text-sm text-slate-600">
              Include details such as where the damage appears and the condition of the outer box.
            </p>
          )}
        </div>

        {/* Photo Uploads */}
        <div className="grid gap-6 md:grid-cols-2">
          <ImageUploadField
            id="upload-product-photo"
            label="Product photograph"
            helperText="Show the damaged or defective area clearly."
            value={productPhoto}
            error={errors.productPhoto}
            onChange={(val) => {
              setProductPhoto(val)
              if (val) setErrors((prev) => ({ ...prev, productPhoto: '' }))
            }}
            onError={(msg) => setErrors((prev) => ({ ...prev, productPhoto: msg }))}
            required
          />

          <ImageUploadField
            id="upload-packaging-photo"
            label="Packaging photograph"
            helperText="Capture the shipping box, seal, or outer damage."
            value={packagingPhoto}
            error={errors.packagingPhoto}
            onChange={(val) => {
              setPackagingPhoto(val)
              if (val) setErrors((prev) => ({ ...prev, packagingPhoto: '' }))
            }}
            onError={(msg) => setErrors((prev) => ({ ...prev, packagingPhoto: msg }))}
            required
          />
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">
            All fields marked <span className="text-red-600">*</span> are required.
          </p>
          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-mid sm:w-auto"
          >
            Submit Claim
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </form>
    </section>
  )
}
