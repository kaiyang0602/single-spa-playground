import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Instrument Platform",
  description: "SSR shell for Instrument micro-frontends"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
