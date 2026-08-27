import { useState } from 'react'
import { assetPath } from '../utils/imagePath'

interface ImageWithFallbackProps {
  src: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
}

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false)
  const resolved = assetPath(src)

  if (error) {
    return (
      <div
        className={`bg-gradient-to-br from-bts-purple-deep to-bts-dark-card flex items-center justify-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-bts-purple-light text-sm text-center px-4">{alt}</span>
      </div>
    )
  }

  return (
    <img
      src={resolved}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setError(true)}
    />
  )
}
