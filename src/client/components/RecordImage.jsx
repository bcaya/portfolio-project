import React from 'react'

const imageHosts = new Set(['i.discogs.com', 'img.discogs.com'])

function isDiscogsImage(src) {
  try {
    const url = new URL(src)
    return url.protocol === 'https:' && imageHosts.has(url.hostname)
  } catch {
    return false
  }
}

export default function RecordImage({ src, alt, loading = 'lazy' }) {
  const [failedSource, setFailedSource] = React.useState(null)

  if (!isDiscogsImage(src) || failedSource === src) {
    return <span className="record-image-placeholder" role={alt ? 'img' : undefined} aria-label={alt ? `${alt}. Image unavailable.` : undefined} aria-hidden={alt ? undefined : true}>Image unavailable</span>
  }

  return (
    <img
      src={src}
      referrerPolicy="no-referrer"
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSource(src)}
    />
  )
}
