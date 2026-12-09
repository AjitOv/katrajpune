"use client"

import { useState, useEffect } from "react"
import { getCategoryFallbackPhoto, upgradeBusinessImageUrl } from "@/lib/images"

interface BusinessImageProps {
  src?: string | null
  alt: string
  category?: string | null
  className?: string
  loading?: "lazy" | "eager"
}

export default function BusinessImage({
  src,
  alt,
  category,
  className = "w-full h-full object-cover",
  loading = "lazy",
}: BusinessImageProps) {
  const hdSrc = upgradeBusinessImageUrl(src, category)
  const fallbackSrc = getCategoryFallbackPhoto(category)
  const [imgSrc, setImgSrc] = useState(hdSrc)

  useEffect(() => {
    setImgSrc(upgradeBusinessImageUrl(src, category))
  }, [src, category])

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc)
        }
      }}
      className={className}
    />
  )
}
