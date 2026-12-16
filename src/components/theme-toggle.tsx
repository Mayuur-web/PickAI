"use client";

import { Moon, Sun } from "lucide-react";
import { useAtlas } from "./providers";

export function ThemeToggle() {
  const { theme, toggleTheme } = useAtlas();
  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line bg-panel-2 text-slate-300 shadow-sm transition hover:border-brand hover:bg-brand/10 hover:text-white"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
