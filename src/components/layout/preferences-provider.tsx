"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";
import type { Locale, ThemeMode } from "@/lib/i18n/types";

const LOCALE_KEY = "fmp-locale";
const THEME_KEY = "fmp-theme";
const PREFS_EVENT = "fmp-preferences-change";

function emitChange() {
  window.dispatchEvent(new Event(PREFS_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PREFS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PREFS_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const raw = window.localStorage.getItem(LOCALE_KEY);
    return raw === "vi" ? "vi" : "en";
  } catch {
    return "en";
  }
}

function getThemeSnapshot(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    if (raw === "light" || raw === "dark" || raw === "system") {
      return raw;
    }
    return "dark";
  } catch {
    return "dark";
  }
}

function applyThemeToDom(theme: ThemeMode) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolvedDark = theme === "dark" || (theme === "system" && prefersDark);
  const root = document.documentElement;
  root.classList.toggle("dark", resolvedDark);
  root.setAttribute("data-theme", resolvedDark ? "dark" : "light");
  root.style.colorScheme = resolvedDark ? "dark" : "light";
}

interface PreferencesContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
}

const PreferencesContext = React.createContext<PreferencesContextValue>({
  locale: "en",
  setLocale: () => {},
  theme: "dark",
  setTheme: () => {},
});

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = React.useSyncExternalStore<Locale>(
    subscribe,
    getLocaleSnapshot,
    () => "en",
  );
  const theme = React.useSyncExternalStore<ThemeMode>(
    subscribe,
    getThemeSnapshot,
    () => "dark",
  );

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  React.useEffect(() => {
    applyThemeToDom(theme);
    if (theme !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyThemeToDom("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [theme]);

  const setLocale = React.useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_KEY, next);
    } catch {
      // Ignore storage errors (private mode / quota).
    }
    document.documentElement.lang = next;
    emitChange();
  }, []);

  const setTheme = React.useCallback((next: ThemeMode) => {
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage errors (private mode / quota).
    }
    applyThemeToDom(next);
    emitChange();
  }, []);

  const value = React.useMemo(
    () => ({ locale, setLocale, theme, setTheme }),
    [locale, setLocale, theme, setTheme],
  );

  return (
    <PreferencesContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return React.useContext(PreferencesContext);
}
