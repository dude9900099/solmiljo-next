import type { Metadata } from "next";

// Self-hosted via @fontsource instead of next/font/google — this sandbox's
// network blocks fonts.googleapis.com, so next/font/google was silently
// falling back to a system font in every dev preview (confirmed in
// /tmp/nextdev.log: "Failed to download Manrope from Google Fonts. Using a
// fallback font instead."). @fontsource ships the actual woff2 files via npm
// (always reachable), so this works identically here and on Vercel, and
// avoids a Google Fonts network request in production too.
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/playfair-display/600-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solmiljö",
  description: "Uterum, altan, pergola, glaspartier och tillval – designade och byggda som en genomtänkt Solmiljö för ditt hem.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sv" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
