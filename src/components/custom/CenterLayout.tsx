import React from "react"

export default function CenterLayout({
  children,
}: {
  children: React.ReactNode
}): React.JSX.Element {
  return (
    <div className="relative flex h-screen w-screen items-center justify-center">
      {children}
    </div>
  )
}
