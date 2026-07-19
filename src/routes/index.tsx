import React, { useEffect } from "react"
import { useStore } from "@nanostores/react"
import { Button } from "@/components/ui/button.tsx"
import {
  beginLogin,
  getClientId,
  handleRedirectCallback,
  isAuthenticated,
} from "@/lib/spotify.ts"
import { toast } from "sonner"
import { Disc3Icon, InfoIcon, LinkIcon, Music2Icon } from "lucide-react"
import { $authed, $openedDialog, $ready } from "@/lib/store.ts"
import { ShimmeringText } from "@/components/animate-ui/primitives/texts/shimmering.tsx"
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router"
import CenterLayout from "@/components/custom/CenterLayout.tsx"

// Router
export const Route = createFileRoute("/")({
  component: HomePage,
})

// Page content
function HomePage(): React.JSX.Element | null {
  const ready = useStore($ready)
  const navigate = useNavigate()

  // Spotify callback
  useEffect(() => {
    ;(async () => {
      const ok = await handleRedirectCallback()
      if (ok) {
        $authed.set(true)
        toast.success("Connected to Spotify")
        await navigate({ to: "/display" })
      }
      const isAuth = isAuthenticated()
      $authed.set(isAuth)
      $ready.set(true)
    })()
  }, [navigate])

  // On login or go to display
  const onConnect = async () => {
    if (isAuthenticated()) {
      await navigate({ to: "/display" })
      return
    }
    if (!getClientId()) {
      $openedDialog.set("auth")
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

  // Code not ready
  if (!ready) {
    return null
  }

  return (
    <CenterLayout>
      {/* Card */}
      <div className="shadow-glow rounded-lg p-10 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl">
          <Music2Icon className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-3xl leading-[1.05] font-bold tracking-tight sm:text-5xl">
          Your <span className="text-gradient">Now Playing</span>,
          <br className="hidden sm:block" />
          <ShimmeringText text=" beautifully" />.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Connect your Spotify account to display the song currently playing -
          title, artist, cover and live progress.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {!isAuthenticated() ? (
            <Button size="lg" onClick={onConnect}>
              <LinkIcon />
              Connect Spotify
            </Button>
          ) : (
            <Link to="/display">
              <Button size="lg">
                <Disc3Icon />
                Go to display
              </Button>
            </Link>
          )}

          <Link to="/about">
            <Button variant="secondary">
              <InfoIcon className="h-4 w-4" />
              About
            </Button>
          </Link>
        </div>
      </div>
    </CenterLayout>
  )
}
