import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

export function useScrollTo() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const hash = sessionStorage.getItem("scrollTo");
    if (!hash) return;
    sessionStorage.removeItem("scrollTo");
    const t = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
    return () => clearTimeout(t);
  }, [location.pathname]);

  const scrollTo = (raw) => {
    const id = raw.replace(/^[/#]+/, "");
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `/#${id}`);
    } else {
      sessionStorage.setItem("scrollTo", id);
      navigate("/");
    }
  };

  return scrollTo;
}