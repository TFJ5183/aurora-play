import { useEffect } from "react"
import { useStore } from "@nanostores/react"
import { isAuthenticated } from "@/lib/spotify.ts"
import { $authed, $isPlaying } from "@/lib/store.ts"
import { AuthDialog } from "@/components/custom/AuthDialog.tsx"
import { ThemeProvider } from "@/components/custom/theme-provider.tsx"

export default function HeaderActions() {
  const isPlaying = useStore($isPlaying)
  useEffect(() => {
    $authed.set(isAuthenticated())
  }, [])

  if (isPlaying) return null

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="flex items-center gap-2">
        <AuthDialog />
      </div>
    </ThemeProvider>
  )
}
