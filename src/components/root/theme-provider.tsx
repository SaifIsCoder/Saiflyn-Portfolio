"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  // Only the initial HTML needs to run the theme script before first paint.
  const type = typeof window === "undefined" ? "text/javascript" : "text/plain";

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      scriptProps={{ type }}
    >
      {children}
    </NextThemesProvider>
  );
}
