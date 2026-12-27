"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { usePreferences } from "@/components/layout/preferences-provider";
import { cn } from "@/lib/utils";
import type { ThemeMode } from "@/lib/i18n/types";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = usePreferences();

  return (
    <div
      role="group"
      aria-label={locale === "vi" ? "Chọn ngôn ngữ" : "Select language"}
      className={cn(
        "inline-flex items-center rounded-md border border-border-subtle bg-surface-1 p-0.5",
        className,
      )}
    >
      {(["en", "vi"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            title={code === "en" ? "English" : "Tiếng Việt"}
            className={cn(
              "rounded-[4px] px-2 py-1 text-[11px] font-semibold uppercase tracking-wide transition-colors cursor-pointer",
              active
                ? "bg-accent text-white"
                : "text-fg-secondary hover:bg-surface-hover hover:text-fg-primary",
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

const THEME_OPTIONS: ReadonlyArray<{
  mode: ThemeMode;
  icon: typeof Sun;
  labelEn: string;
  labelVi: string;
}> = [
  { mode: "light", icon: Sun, labelEn: "Light theme", labelVi: "Nền sáng" },
  { mode: "dark", icon: Moon, labelEn: "Dark theme", labelVi: "Nền tối" },
  { mode: "system", icon: Monitor, labelEn: "System theme", labelVi: "Theo hệ thống" },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const { locale, theme, setTheme } = usePreferences();

  return (
    <div
      role="group"
      aria-label={locale === "vi" ? "Chọn giao diện màu" : "Select color theme"}
      className={cn(
        "inline-flex items-center rounded-md border border-border-subtle bg-surface-1 p-0.5",
        className,
      )}
    >
      {THEME_OPTIONS.map((option) => {
        const Icon = option.icon;
        const active = theme === option.mode;
        const label = locale === "vi" ? option.labelVi : option.labelEn;

        return (
          <button
            key={option.mode}
            type="button"
            onClick={() => setTheme(option.mode)}
            aria-label={label}
            aria-pressed={active}
            title={label}
            className={cn(
              "inline-flex h-6.5 w-6.5 items-center justify-center rounded-[4px] transition-colors cursor-pointer",
              active
                ? "bg-accent text-white"
                : "text-fg-secondary hover:bg-surface-hover hover:text-fg-primary",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
