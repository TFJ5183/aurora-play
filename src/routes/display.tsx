import React from "react"
import { NowPlayingCard } from "@/components/custom/NowPlayingCard.tsx"
import { isAuthed, type NowPlaying } from "@/lib/spotify.ts"
import { $cover, $isPlaying } from "@/lib/store.ts"
import { createFileRoute } from "@tanstack/react-router"
import CenterLayout from "@/components/custom/CenterLayout.tsx"
import Background from "@/components/custom/Background.tsx"

// Router
export const Route = createFileRoute("/display")({
  beforeLoad: () => isAuthed(),
  component: DisplayPage,
})

// Page content
function DisplayPage(): React.JSX.Element {
  return (
    <CenterLayout>
      {/* Background */}
      <Background />

      {/* Now planing card */}
      <NowPlayingCard
        onTrackChange={(d: NowPlaying | null) => {
          if (d) {
            $cover.set(d.cover)
            $isPlaying.set(d.isPlaying)
          } else {
            $cover.set(undefined)
            $isPlaying.set(false)
          }
        }}
      />
    </CenterLayout>
  )
}
