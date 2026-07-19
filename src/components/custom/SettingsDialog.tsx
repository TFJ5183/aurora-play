import React, { useState } from "react"
import { Link, useNavigate } from "@tanstack/react-router"
import {
  Info,
  LogOut,
  type LucideIcon,
  Monitor,
  Moon,
  SaveIcon,
  Settings,
  Sun,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import {
  formatPercentage,
  getBlur,
  getPercentDigits,
  setBlur as saveBlur,
  setPercentDigits,
} from "@/lib/preferences"
import { logout } from "@/lib/spotify"
import { toast } from "sonner"
import { useStore } from "@nanostores/react"
import { $authed, $cover, $isPlaying, $openedDialog } from "@/lib/store.ts"
import { type Theme, useTheme } from "@/components/theme-provider.tsx"

// Setting dialog
export function SettingsDialog({
  trigger,
}: {
  trigger?: React.ReactNode
}): React.JSX.Element {
  const open = useStore($openedDialog)
  const [digits, setDigits] = useState<number>(getPercentDigits())
  const [blur, setBlurValue] = useState<number>(getBlur())
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()

  const setOpen = (val: boolean) => $openedDialog.set(val ? "settings" : null)

  // Saves
  const save = () => {
    setPercentDigits(digits)
    saveBlur(blur)
    toast.success("Settings saved")
    setOpen(false)
  }

  // Log out
  const onLogout = () => {
    logout()
    $authed.set(false)
    $cover.set(undefined)
    $isPlaying.set(false)
    toast.success("Logged out")
    setOpen(false)
    navigate({ to: "/" })
  }

  // Valuables themes to select
  const themes: { v: Theme; label: string; Icon: LucideIcon }[] = [
    { v: "light", label: "Light", Icon: Sun },
    { v: "dark", label: "Dark", Icon: Moon },
    { v: "system", label: "System", Icon: Monitor },
  ]

  return (
    <Dialog open={open === "settings"} onOpenChange={setOpen}>
      {/* Trigger */}
      <DialogTrigger asChild>
        {trigger || (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Settings"
            className="glass rounded-full"
          >
            <Settings className="h-5 w-5" />
          </Button>
        )}
      </DialogTrigger>
      {/* Content */}
      <DialogContent className="glass max-h-[90vh] overflow-y-auto sm:max-w-xl">
        {/* Header */}
        <DialogHeader>
          <DialogTitle className="text-xl tracking-tight">Settings</DialogTitle>
          <DialogDescription>
            Configure your display preferences.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-6">
          {/* Theme */}
          <div className="space-y-2">
            <Label>Theme</Label>
            <RadioGroup
              value={theme ?? "system"}
              onValueChange={(v: Theme) => setTheme(v)}
              className="grid grid-cols-3 gap-2"
            >
              {themes.map(({ v, label, Icon }) => (
                <label
                  key={v}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm transition ${theme === v ? "border-primary bg-primary/5" : "border-border/60 hover:bg-muted/40"}`}
                >
                  <RadioGroupItem value={v} id={`theme-${v}`} />
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{label}</span>
                </label>
              ))}
            </RadioGroup>
          </div>

          {/* Background Blur */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="blur-slider"
                className="text-base font-semibold tracking-tight"
              >
                Background Blur
              </Label>
              <span className="text-sm font-medium text-primary tabular-nums">
                {blur}px
              </span>
            </div>
            <div className="mt-2 rounded-xl border border-border/60 p-4">
              <Slider
                id="blur-slider"
                min={0}
                max={100}
                step={1}
                value={[blur]}
                onValueChange={(v) => setBlurValue(v[0])}
              />
              <p className="mt-4 text-xs text-muted-foreground">
                Adjust the blur intensity of the background cover art.
              </p>
            </div>
          </div>

          {/* Percentage display */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="digits-slider"
                className="text-base font-semibold tracking-tight"
              >
                Song progress decimal places
              </Label>
              <span className="text-sm font-medium text-primary tabular-nums">
                {digits === -1
                  ? "Hidden"
                  : `${digits} - ${formatPercentage(42.1234, digits)}`}
              </span>
            </div>
            <div className="mt-2 rounded-xl border border-border/60 p-4">
              <Slider
                id="digits-slider"
                min={-1}
                max={3}
                step={1}
                value={[digits]}
                onValueChange={(v) => setDigits(v[0])}
              />
              <p className="mt-4 text-xs text-muted-foreground">
                Set to <strong>-1</strong> to hide the percentage display. 0-3
                defines the number of decimal places.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-start">
            <Link to="/about" onClick={() => setOpen(false)}>
              <Button variant="ghost">
                <Info className="h-4 w-4" />
                About
              </Button>
            </Link>
            <Button variant="ghost" onClick={onLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
          <Button onClick={save} className="w-full rounded-full px-8 sm:w-auto">
            <SaveIcon />
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
