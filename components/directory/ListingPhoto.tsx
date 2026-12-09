"use client"

import { useState } from "react"
import { getCategoryFallbackPhoto, upgradeBusinessImageUrl } from "@/lib/images"

export const dairyPhoto = "/images/katraj-dairy-2012.jpg"

export default function ListingPhoto({
  src,
  name,
  category,
  className,
}: {
  src?: string | null
  name: string
  category?: string | null
  className: string
}) {
  const initialSrc = src === dairyPhoto ? dairyPhoto : upgradeBusinessImageUrl(src, category)
  const fallbackSrc = getCategoryFallbackPhoto(category)
  const [currentSrc, setCurrentSrc] = useState(initialSrc)
  const [exhausted, setExhausted] = useState(false)

  if (exhausted) return null
  const historical = currentSrc === dairyPhoto

  return (
    <figure>
      <img
        src={currentSrc}
        alt={historical ? "Katraj Dairy building and rooftop sign in 2012" : name}
        loading="lazy"
        onError={() => {
          if (currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc)
          } else {
            setExhausted(true)
          }
        }}
        className={className}
      />
      {historical && (
        <figcaption className="bg-white px-3 py-1 text-xs text-gray-600">
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Katraj_dairy_(1).JPG">
            Katraj Dairy, 2012 · Miteshbhodia
          </a>
          {" · "}
          <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">
            CC BY-SA 3.0
          </a>{" "}
          (resized)
        </figcaption>
      )}
    </figure>
  )
}
