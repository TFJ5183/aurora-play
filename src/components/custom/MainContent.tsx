import React, { useEffect } from "react"
import { useStore } from "@nanostores/react"
import { Button } from "@/components/ui/button.tsx"
import { NowPlayingCard } from "@/components/custom/NowPlayingCard.tsx"
import {
  beginLogin,
  getClientId,
  handleRedirectCallback,
  isAuthenticated,
  logout,
  type NowPlaying,
} from "@/lib/spotify.ts"
import { toast } from "sonner"
import { InfoIcon, LinkIcon, LogOut, Music2Icon } from "lucide-react"
import { $authed, $cover, $isPlaying, $ready, $authOpen } from "@/lib/store.ts"
import { ThemeProvider } from "@/components/custom/theme-provider.tsx"
import { ShimmeringText } from "@/components/animate-ui/primitives/texts/shimmering.tsx"

export default function MainContent(): React.JSX.Element | null {
  const authed = useStore($authed)
  const ready = useStore($ready)
  const isPlaying = useStore($isPlaying)

  // Waits for spotify callback
  useEffect(() => {
    ;(async () => {
      const ok = await handleRedirectCallback()
      if (ok) {
        $authed.set(true)
        toast.success("Connected to Spotify")
      }
      $authed.set(isAuthenticated())
      $ready.set(true)
    })()
  }, [])

  // On login
  const onLogin = async () => {
    if (!getClientId()) {
      $authOpen.set(true)
      return
    }
    try {
      await beginLogin()
    } catch (e: unknown) {
      if (e instanceof Error) {
        toast.error(e.message)
      } else {
        toast.error("An unknown error occurred")
      }
    }
  }

  // On logout
  const onLogout = () => {
    logout()
    $authed.set(false)
    $cover.set(undefined)
    $isPlaying.set(false)
    toast.success("Logged out")
  }

  // Code not ready
  if (!ready) {
    return null
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="flex min-h-screen w-full flex-col items-center justify-center p-4">
        {authed ? (
          <div className="flex flex-col items-center gap-8">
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
            {!isPlaying && (
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  onClick={onLogout}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
                <a href="/about">
                  <Button
                    variant="ghost"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <InfoIcon className="mr-2 h-4 w-4" />
                    About
                  </Button>
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="glass shadow-glow rounded-[2rem] p-10 text-center">
            <div className="glass mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl">
              <Music2Icon className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-3xl leading-[1.05] font-bold tracking-tight sm:text-5xl">
              Your <span className="text-gradient">Now Playing</span>,
              <br className="hidden sm:block" />
              <ShimmeringText text=" beautifully" />.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">
              Connect your Spotify account to display the song currently playing
              - title, artist, cover and live progress.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" onClick={onLogin}>
                <LinkIcon />
                Connect Spotify
              </Button>

              <a href="/about">
                <Button variant="secondary">
                  <InfoIcon className="h-4 w-4" />
                  About
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </ThemeProvider>
  )
}
