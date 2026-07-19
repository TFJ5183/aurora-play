import { atom } from "nanostores"

// Is authed
export const $authed = atom<boolean>(false)

// Is ready
export const $ready = atom<boolean>(false)

// Open dialog
export type Dialog = "settings" | "auth"
export const $openedDialog = atom<Dialog | null>(null)

// Cover url
export const $cover = atom<string | undefined>(undefined)

// Is playing
export const $isPlaying = atom<boolean>(false)
