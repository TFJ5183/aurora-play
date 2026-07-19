import { useStore } from "@nanostores/react"
import { $cover, $isPlaying } from "@/lib/store.ts"
import React from "react"
import { useBlur } from "@/lib/preferences"

// Background
export default function Background(): React.JSX.Element | null {
  const cover = useStore($cover)
  const isPlaying = useStore($isPlaying)
  const blur = useBlur()

  // No background
  if (cover == null) {
    return null
  }

  return (
    <div className="absolute flex h-screen w-screen items-center justify-center overflow-hidden">
      {/* Image */}
      <img
        src={cover}
        alt="Background"
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-all duration-2000"
        style={{
          filter: `blur(${blur}px) saturate(${isPlaying ? 140 : 0}%) grayscale(${isPlaying ? 0 : 100}%)`,
        }}
      />
      {/* Darker*/}
      <div className="absolute inset-0 -z-10 bg-background/5 dark:bg-background/70" />
    </div>
  )
}
