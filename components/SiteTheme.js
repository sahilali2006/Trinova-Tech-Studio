"use client";

import { ThemeProvider } from "next-themes";

const desktop = "(min-width: 801px)";

// Correct the server fallback before paint without saving a preference.
const initialTheme = `
  try {
    if (!localStorage.getItem("theme") && matchMedia("${desktop}").matches) {
      document.documentElement.dataset.theme = "dark";
    }
  } catch {}
`;

export default function SiteTheme({ children }) {
  const largeScreen = typeof window !== "undefined" && window.matchMedia(desktop).matches;
  return (
    <ThemeProvider attribute="data-theme" defaultTheme={largeScreen ? "dark" : "light"}
      enableSystem={false} enableColorScheme={false}>
      <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      {children}
    </ThemeProvider>
  );
}
