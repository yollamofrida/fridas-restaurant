"use client"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"
import { Palette } from "lucide-react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "red" ? "gold" : "red")}
      title={`Switch to ${theme === "red" ? "gold" : "red"} theme`}
      className={`bg-transparent border-none hover:bg-transparent ${theme === "gold" ? "text-white hover:text-[#06B6D4]" : ""}`}
    >
      <Palette className={`h-5 w-5 ${theme === "red" ? "text-red-700" : "text-[#06B6D4]"}`} />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
