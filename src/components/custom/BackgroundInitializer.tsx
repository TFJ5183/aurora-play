import React, { useEffect } from "react"
import { fetchNowPlaying, isAuthenticated } from "@/lib/spotify.ts"
import { $authed, $cover, $isPlaying } from "@/lib/store.ts"

export default function BackgroundInitializer(): React.JSX.Element | null {
  useEffect(() => {
    // Check auth
    const authed = isAuthenticated()
    $authed.set(authed)

    if (authed) {
      // Fetch initial data for background
      const load = async () => {
        const d = await fetchNowPlaying()
        if (d) {
          $cover.set(d.cover)
          $isPlaying.set(d.isPlaying)
        }
      }
      load()
    }
  }, [])

  return null
}
