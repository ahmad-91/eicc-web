"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();
const THEME_KEY = "alemad-theme";
const LEGACY_THEME_KEY = "zha-theme";
const MANUAL_KEY = "alemad-theme-manual";
const LEGACY_MANUAL_KEY = "zha-theme-manual";

function readInitialDark() {
  if (typeof window === "undefined") return false;
  try {
    const saved = localStorage.getItem(THEME_KEY) || localStorage.getItem(LEGACY_THEME_KEY);
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDark(readInitialDark());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  }, [dark, ready]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(MANUAL_KEY) || localStorage.getItem(LEGACY_MANUAL_KEY)) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => setDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const toggleTheme = () => {
    localStorage.setItem(MANUAL_KEY, "1");
    setDark((d) => !d);
  };

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
