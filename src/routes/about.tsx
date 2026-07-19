import React from "react"
import {
  CodeXmlIcon,
  CopyrightIcon,
  HomeIcon,
  Music2Icon,
  ShieldCheckIcon,
} from "lucide-react"
import { GITHUB_LINK } from "@/lib/utils.ts"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { createFileRoute, Link } from "@tanstack/react-router"
import CenterLayout from "@/components/custom/CenterLayout.tsx"
import Background from "@/components/custom/Background.tsx"

// Router
export const Route = createFileRoute("/about")({
  component: AboutPage,
})

// Page content
function AboutPage(): React.JSX.Element {
  return (
    <CenterLayout>
      {/* Background */}
      <Background />

      {/* Card */}
      <main className="flex flex-1 items-center justify-center p-6">
        <div className="shadow-glow max-w-2xl rounded-xl bg-background/25 p-8 backdrop-blur-3xl md:p-12">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl">
              <Music2Icon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">AuroraPlay</h1>
              <p className="text-muted-foreground">
                Your music, beautifully displayed.
              </p>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed">
            <section>
              <p>
                AuroraPlay is an open-source web application designed to
                showcase your current Spotify playback in a minimal, elegant
                dashboard. Perfect for second screens, streamers, or anyone who
                wants their music to look as good as it sounds.
              </p>
            </section>

            <div className="grid grid-cols-1 gap-6 py-4 md:grid-cols-2">
              {/* Frontend only */}
              <div>
                <h3 className="font-bold">Frontend Only</h3>
                <p className="text-sm text-muted-foreground">
                  This is a static web application. No backend server is used
                  for processing your data.
                </p>
              </div>

              {/* Client side data */}
              <div>
                <h3 className="font-bold">Client-Side Data</h3>
                <p className="text-sm text-muted-foreground">
                  Your Spotify configuration and tokens are stored exclusively
                  in your browser's local storage.
                </p>
              </div>
            </div>

            {/* Legal */}
            <section className="space-y-4 rounded-2xl border border-border/40 bg-muted/30 p-6 text-base text-muted-foreground">
              <div className="mb-2 flex items-center gap-2 font-semibold text-foreground">
                <ShieldCheckIcon className="h-5 w-5 text-primary" />
                Legal & Privacy
              </div>
              <p>
                Made by TFJ. I do not own any of the content displayed (album
                art, titles, or artist names), which are provided by the Spotify
                API.
              </p>
              <p>
                I cannot be held responsible for any misinformation, data loss,
                or other actions resulting from the use of this application. By
                using AuroraPlay, you acknowledge that you are using your own
                Spotify Client credentials and are responsible for your own
                data.
              </p>
            </section>
          </div>

          {/* Separator */}
          <Separator className="my-5" />

          {/* Footer */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <CopyrightIcon size={15} />
              {new Date().getFullYear()} AuroraPlay
            </p>
            <div className="flex gap-4">
              <a href={GITHUB_LINK} target="_blank" rel="noreferrer">
                <Button variant="ghost">
                  <CodeXmlIcon /> Source Code
                </Button>
              </a>

              <Link to="/">
                <Button variant="secondary">
                  <HomeIcon /> Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </CenterLayout>
  )
}
