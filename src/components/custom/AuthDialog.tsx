import React, { useEffect, useState } from "react"
import { Check, Copy, Disc3Icon, LogOut } from "lucide-react"
import { useNavigate } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  beginLogin,
  getClientId,
  getRedirectUri,
  isAuthenticated,
  logout,
  setClientId,
} from "@/lib/spotify"
import { toast } from "sonner"
import { useStore } from "@nanostores/react"
import { $authed, $cover, $isPlaying, $openedDialog } from "@/lib/store.ts"

export function AuthDialog(): React.JSX.Element {
  const open = useStore($openedDialog)
  const authed = useStore($authed)
  const [value, setValue] = useState("")
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()
  const redirect = getRedirectUri()

  // Initialize from localStorage on mount
  useEffect(() => {
    $authed.set(isAuthenticated())
    const savedId = getClientId()
    if (savedId) {
      setTimeout(() => setValue(savedId), 0)
    }
  }, [])

  // Update value when dialog opens
  const onOpenChange = (val: boolean) => {
    if (val) {
      setValue(getClientId())
    }
    setOpen(val)
  }

  const onLogout = () => {
    logout()
    $authed.set(false)
    $cover.set(undefined)
    $isPlaying.set(false)
    toast.success("Logged out")
    setOpen(false)
    navigate({ to: "/" })
  }

  const setOpen = (val: boolean) => $openedDialog.set(val ? "auth" : null)

  const copyRedirect = async () => {
    await navigator.clipboard.writeText(redirect)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const saveAndLogin = async () => {
    setClientId(value)
    if (!value.trim()) {
      toast.error("Please enter a Client ID")
      return
    }
    try {
      await beginLogin()
      setOpen(false)
    } catch (e: unknown) {
      if (e instanceof Error) {
        toast.error(e.message)
      } else {
        toast.error("An unknown error occurred")
      }
    }
  }

  return (
    <Dialog open={open === "auth"} onOpenChange={onOpenChange}>
      <DialogContent className="glass max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl tracking-tight">
            <Disc3Icon className="h-5 w-5" />
            Spotify Connection
          </DialogTitle>
          <DialogDescription>
            {authed
              ? "You are connected to Spotify."
              : "Set up your Spotify Developer credentials to connect your account."}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-6">
          {!authed ? (
            <>
              {/* How to get a Client ID */}
              <section className="rounded-xl border border-border/60 bg-muted/30 p-4 text-sm">
                <h3 className="mb-2 font-semibold tracking-tight">
                  How to get a Spotify Client ID
                </h3>
                <ol className="list-inside list-decimal space-y-1.5 text-muted-foreground">
                  <li>
                    Go to the{" "}
                    <a
                      className="text-primary underline"
                      href="https://developer.spotify.com/dashboard"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Spotify Developer Dashboard
                    </a>{" "}
                    and log in.
                  </li>
                  <li>
                    Click <strong>Create app</strong>. Pick any name and
                    description.
                  </li>
                  <li>
                    Paste this exact <strong>Redirect URI</strong> into the app
                    settings:
                    <div className="mt-2 flex items-center gap-2">
                      <code className="block flex-1 rounded-md border border-border/60 bg-background px-3 py-2 text-xs break-all">
                        {redirect}
                      </code>
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={copyRedirect}
                        aria-label="Copy redirect URI"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-primary" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </li>
                  <li>
                    Select the <strong>Web API</strong> scope, then save.
                  </li>
                  <li>
                    Open your app's <strong>Settings</strong> and copy the{" "}
                    <strong>Client ID</strong>. Paste it below.
                  </li>
                </ol>
              </section>

              {/* Client ID */}
              <div className="space-y-2">
                <Label htmlFor="cid">Spotify Client ID</Label>
                <Input
                  id="cid"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                />
              </div>
            </>
          ) : (
            <div className="py-4 text-center">
              <p className="text-sm text-muted-foreground">
                Connected with Client ID:{" "}
                <code className="rounded bg-muted px-1">{getClientId()}</code>
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <DialogFooter className="flex flex-row items-center justify-between gap-2 sm:justify-between">
          {authed && (
            <Button
              variant="destructive"
              onClick={onLogout}
              className="gap-2 rounded-full px-6"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          )}
          <div className="flex-1" />
          {!authed && (
            <Button
              onClick={saveAndLogin}
              disabled={!value.trim()}
              className="rounded-full px-6"
            >
              Connect & Login
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
