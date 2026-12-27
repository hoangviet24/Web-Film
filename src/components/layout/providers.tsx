"use client";

import * as React from "react";
import { PreferencesProvider } from "@/components/layout/preferences-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <PreferencesProvider>{children}</PreferencesProvider>;
}
