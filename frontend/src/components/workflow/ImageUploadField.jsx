import { useRef } from 'react'
import { Camera, Film, Image as ImageIcon, Trash2, Upload } from 'lucide-react'

const MAX_IMAGE_BYTES = 10 * 1024 * 1024
const MAX_VIDEO_BYTES = 25 * 1024 * 1024

function readFilePreview(file, onLoaded) {
  const isVideo = file.type.startsWith('video/')
  if (isVideo) {
    const objectUrl = URL.createObjectURL(file)
    onLoaded({
      name: file.name,
      sizeKB: Math.max(1, Math.round(file.size / 1024)),
      url: objectUrl,
      mediaType: 'video',
    })
    return
  }

  const reader = new FileReader()
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onLoaded({
        name: file.name,
        sizeKB: Math.max(1, Math.round(file.size / 1024)),
        url: reader.result,
        mediaType: 'image',
      })
    }
  }
  reader.readAsDataURL(file)
}

export function ImageUploadField({
  id,
  label,
  helperText,
  value,
  error,
  onChange,
  onError,
  showCameraButton = false,
  allowVideo = true,
  required = false,
}) {
  const uploadInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const acceptAttr = allowVideo ? 'image/*,video/*' : 'image/*'

  const handleFile = (file) => {
    if (!file) return
    const isImage = file.type.startsWith('image/')
    const isVideo = file.type.startsWith('video/')

    if (!isImage && !(allowVideo && isVideo)) {
      if (onError) {
        onError(
          allowVideo
            ? 'Please choose a valid image (JPG, PNG, WEBP) or video (MP4, WEBM, MOV).'
            : 'Please select a valid image file (JPG, PNG, or WEBP).'
        )
      }
      return
    }

    const limit = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES
    if (file.size > limit) {
      if (onError) {
        onError(
          isVideo
            ? 'Please choose a video smaller than 25 MB.'
            : 'Please choose an image smaller than 10 MB.'
        )
      }
      return
    }

    if (onError) onError('')
    readFilePreview(file, onChange)
  }

  const handleRemove = () => {
    if (value?.mediaType === 'video' && value.url?.startsWith('blob:')) {
      URL.revokeObjectURL(value.url)
    }
    onChange(null)
  }

  const isVideoValue = value?.mediaType === 'video'

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>
      {helperText && <p className="mt-1 text-sm text-slate-600">{helperText}</p>}

      <input
        ref={uploadInputRef}
        id={id}
        type="file"
        accept={acceptAttr}
        className="sr-only"
        onChange={(e) => {
          handleFile(e.target.files?.[0])
          e.target.value = ''
        }}
      />

      {showCameraButton && (
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          aria-label={`Take photo for ${label}`}
          className="sr-only"
          onChange={(e) => {
            handleFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
      )}

      {value ? (
        <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
          <div className="relative aspect-[16/10] w-full bg-slate-100">
            {isVideoValue ? (
              <video
                src={value.url}
                controls
                playsInline
                className="h-full w-full object-contain bg-charcoal"
              />
            ) : (
              <img
                src={value.url}
                alt={`Preview of ${label}`}
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              {isVideoValue ? (
                <Film className="h-4.5 w-4.5 shrink-0 text-electric-600" />
              ) : (
                <ImageIcon className="h-4.5 w-4.5 shrink-0 text-electric-600" />
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-navy-900">{value.name}</p>
                <p className="text-sm text-slate-600">
                  {value.sizeKB >= 1024
                    ? `${(value.sizeKB / 1024).toFixed(1)} MB`
                    : `${value.sizeKB} KB`}{' '}
                  · Local {isVideoValue ? 'video' : 'image'} preview
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => uploadInputRef.current?.click()}
                className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={handleRemove}
                aria-label={`Remove ${label}`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`mt-3 rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
            error
              ? 'border-red-300 bg-red-50/40'
              : 'border-slate-300 bg-slate-50/70 hover:border-electric-400 hover:bg-electric-50/30'
          }`}
        >
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-electric-600 shadow-xs ring-1 ring-slate-200">
            <Upload className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-navy-900">
            {showCameraButton
              ? 'Capture or upload a photograph or video'
              : 'Upload a photograph or short video'}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            {allowVideo
              ? 'Images up to 10 MB · Videos up to 25 MB'
              : 'JPG, PNG, or WEBP up to 10 MB'}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {showCameraButton && (
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-mid"
              >
                <Camera className="h-4.5 w-4.5" />
                Take Photo
              </button>
            )}
            <button
              type="button"
              onClick={() => uploadInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
            >
              <Upload className="h-4.5 w-4.5" />
              {showCameraButton ? 'Upload File' : 'Choose File'}
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="mt-2 text-sm font-medium text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
