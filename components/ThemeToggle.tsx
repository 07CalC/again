"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="theme-toggle"
    >
      <span className="dark:hidden">
        <Moon size={18} strokeWidth={1.75} />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:block">
        <Sun size={18} strokeWidth={1.75} />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
