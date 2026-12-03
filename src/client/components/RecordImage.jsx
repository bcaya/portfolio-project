import React from 'react'

export default function RecordImage({ src, alt, loading = 'lazy' }) {
  const [failedSource, setFailedSource] = React.useState(null)

  if (!src || failedSource === src) {
    return <span className="record-image-placeholder" role={alt ? 'img' : undefined} aria-label={alt ? `${alt}. Image unavailable.` : undefined} aria-hidden={alt ? undefined : true}>Image unavailable</span>
  }

  return (
    <img
      src={`/proxy-image?url=${encodeURIComponent(src)}`}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSource(src)}
    />
  )
}
