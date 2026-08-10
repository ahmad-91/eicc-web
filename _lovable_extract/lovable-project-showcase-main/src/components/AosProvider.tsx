import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import AOS from "aos";
import "aos/dist/aos.css";

/** Initializes AOS once and refreshes on every route change so newly-mounted
 *  elements pick up the `data-aos` observer (mirrors the HTML reference). */
export function AosProvider() {
  const { location } = useRouterState();

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 40,
      disable: () =>
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  useEffect(() => {
    // Let the new route mount, then rescan.
    const t = window.setTimeout(() => AOS.refreshHard(), 60);
    return () => window.clearTimeout(t);
  }, [location.pathname]);

  return null;
}
