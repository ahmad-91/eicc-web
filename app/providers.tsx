"use client";

import { useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { store } from "store";
import { ThemeProvider } from "context/ThemeContext";
import { fetchAccount, hydrateAuth } from "store/authSlice";
import i18n from "i18n/i18n";
import "react-image-crop/dist/ReactCrop.css";

function ClientHydration({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(hydrateAuth());
    dispatch(fetchAccount() as any);
    const saved = localStorage.getItem("i18nextLng") || "";
    if (saved.startsWith("en") && !i18n.language?.startsWith("en")) {
      i18n.changeLanguage("en");
    }
  }, [dispatch]);

  return <>{children}</>;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <ClientHydration>{children}</ClientHydration>
      </ThemeProvider>
    </Provider>
  );
}
