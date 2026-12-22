import SiteTheme from "../components/SiteTheme";
import "./globals.css";
import { markPath } from "../components/BrandMark";

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -112 662 662">
  <style>path{fill:#3932b6}@media(prefers-color-scheme:dark){path{fill:#b1caff}}</style>
  <path d="${markPath}"/>
</svg>`;

export const metadata = {
  icons: { icon: `data:image/svg+xml,${encodeURIComponent(favicon)}` },
  title: "Trinova Tech Studio | Web, Apps, SEO & AI Automation",
  description: "Website and app development, design, digital marketing and AI automation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SiteTheme>{children}</SiteTheme>
      </body>
    </html>
  );
}


