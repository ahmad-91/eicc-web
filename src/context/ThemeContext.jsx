// src/context/ThemeContext.js
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

function readInitialDark() {
  if (typeof window === "undefined") return false;
  try {
    const saved = localStorage.getItem("zha-theme");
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
    localStorage.setItem("zha-theme", dark ? "dark" : "light");
  }, [dark, ready]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem("zha-theme-manual")) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => setDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const toggleTheme = () => {
    localStorage.setItem("zha-theme-manual", "1");
    setDark((d) => !d);
  };

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
