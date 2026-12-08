"use client"

import { useState } from "react"

export const dairyPhoto = "/images/katraj-dairy-2012.jpg"

export default function ListingPhoto({ src, name, className }: { src: string; name: string; className: string }) {
  const [failed, setFailed] = useState("")
  if (failed === src) return null
  const historical = src === dairyPhoto
  return <figure>
    <img src={src} alt={historical ? "Katraj Dairy building and rooftop sign in 2012" : name}
      loading="lazy" onError={() => setFailed(src)} className={className} />
    {historical && <figcaption className="bg-white px-3 py-1 text-xs text-gray-600">
      <a className="underline" href="https://commons.wikimedia.org/wiki/File:Katraj_dairy_(1).JPG">Katraj Dairy, 2012 · Miteshbhodia</a>
      {" · "}<a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> (resized)
    </figcaption>}
  </figure>
}
