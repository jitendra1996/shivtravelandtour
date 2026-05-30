import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { siteConfig } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `Air Tickets Travel Agents Phone Number Dial ${siteConfig.phoneDisplay}`,
  description: `${siteConfig.brandName} — Search & book flights. Call toll free ${siteConfig.phoneDisplay}. Unpublished fares and 24/7 travel agents.`,
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.brandName,
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1b64a0" },
    { media: "(prefers-color-scheme: dark)", color: "#1b64a0" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full min-w-0 overflow-x-clip antialiased`} suppressHydrationWarning>
      <body className="flex min-h-dvh min-w-0 flex-col overflow-x-clip bg-[var(--background)] text-slate-900 antialiased" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
