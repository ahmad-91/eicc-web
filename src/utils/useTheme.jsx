import { useState, useCallback } from "react"; // ← حذفنا useEffect

export function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("zha-theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // التغيير يصير مباشرة — بدون انتظار React
  const toggle = useCallback(() => {
    setDark(prev => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next); // ← فوري
      localStorage.setItem("zha-theme", next ? "dark" : "light"); // ← فوري
      return next;
    });
  }, []);

  return [dark, toggle]; // ← رجّعنا toggle بدل setDark
}