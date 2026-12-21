import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Soulty One — Structural Editor",
  description: "Soulty modular structural building platform",
};

// viewport-fit=cover lets the layout use the full iPhone screen; safe-area padding keeps
// the header and tab bar clear of the notch and home indicator.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
