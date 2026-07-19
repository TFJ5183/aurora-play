import { createRootRoute, Outlet } from "@tanstack/react-router"
import LogoButton from "@/components/custom/LogoButton.tsx"
import { Toaster } from "@/components/ui/sonner.tsx"
import { useEffect } from "react"
import { $ready } from "@/lib/store.ts"

// Root layout
export const Route = createRootRoute({
  component: RootComponent,
})

// Layout content
function RootComponent() {
  useEffect(() => {
    $ready.set(true)
  }, [])

  return (
    <>
      {/* Toaster */}
      <Toaster />

      {/* Logo */}
      <LogoButton />

      {/* Actual content */}
      <Outlet />
    </>
  )
}
