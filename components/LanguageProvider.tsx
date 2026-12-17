"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { COPY, type Copy, type Lang } from "@/lib/i18n";

const STORAGE_KEY = "tabassamu-lang";
const CHANGE_EVENT = "tabassamu-lang-change";

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getClientSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "sw" || saved === "en") return saved;
  } catch {
    // ignore storage restrictions
  }
  const fromQuery = new URLSearchParams(window.location.search).get("lang");
  if (fromQuery === "sw" || fromQuery === "en") return fromQuery;
  return "en";
}

function getServerSnapshot(): Lang {
  return "en";
}

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Copy;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: COPY.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  useEffect(() => {
    const fromQuery = new URLSearchParams(window.location.search).get("lang");
    if (fromQuery === "sw" || fromQuery === "en") {
      try {
        if (window.localStorage.getItem(STORAGE_KEY) !== fromQuery) {
          window.localStorage.setItem(STORAGE_KEY, fromQuery);
          window.dispatchEvent(new Event(CHANGE_EVENT));
        }
      } catch {
        // ignore storage restrictions
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next: Lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage restrictions
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-toggle" role="group" aria-label="Language">
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={lang === "en" ? "is-active" : undefined}
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => setLang("sw")}
        aria-pressed={lang === "sw"}
        className={lang === "sw" ? "is-active" : undefined}
      >
        SW
      </button>
    </div>
  );
}
