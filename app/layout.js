import SiteTheme from "../components/SiteTheme";
import "./globals.css";
import { markPath } from "../components/BrandMark";

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -112 662 662">
  <style>path{fill:#3932b6}@media(prefers-color-scheme:dark){path{fill:#b1caff}}</style>
  <path d="${markPath}"/>
</svg>`;

const title = "Trinova Tech Studio | Web, Apps, SEO & AI Automation";
const description = "Website and app development, design, digital marketing and AI automation.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://trinovatechstudio.com");
const preview = {
  url: "/trinova-preview.png",
  width: 1200,
  height: 630,
  alt: "Trinova Tech Studio logo",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: `data:image/svg+xml,${encodeURIComponent(favicon)}` },
  title,
  description,
  openGraph: {
    type: "website",
    siteName: "Trinova Tech Studio",
    title,
    description,
    images: [{ ...preview, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [preview],
  },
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
