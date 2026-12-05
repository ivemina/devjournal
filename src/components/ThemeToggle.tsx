"use client";

import { useLayoutEffect } from "react";

type Theme = "light" | "dark";

function getCurrentTheme(): Theme {
  const attribute = document.documentElement.getAttribute("data-theme");
  if (attribute === "light" || attribute === "dark") return attribute;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeToggle() {
  // In development, React can clear the attribute the script set.
  // This puts the saved choice back. It does nothing in production.
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") {
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      // localStorage can be unavailable (for example in private windows)
    }
  }, []);

  function toggle() {
    const next: Theme = getCurrentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // The theme still changes for this visit; it just won't be remembered
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded border border-border px-3 py-1 text-sm text-muted hover:border-foreground/40 hover:text-foreground"
    >
      <span className="theme-label-dark">Use dark theme</span>
      <span className="theme-label-light">Use light theme</span>
    </button>
  );
}