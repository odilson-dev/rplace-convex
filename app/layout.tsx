import type { Metadata, Viewport } from "next";
import { Geist_Mono, Nunito, Nunito_Sans } from "next/font/google";
import { ConvexClientProvider } from "./convex-client-provider";
import { ThemeInit } from "./theme-init";
import "./globals.css";

const display = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const sans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Place — paint together, live",
  description:
    "A friendly real-time collaborative pixel canvas. Drop a color, watch friends reply, and grow something together.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <ThemeInit />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <ConvexClientProvider>{children}</ConvexClientProvider>
      </body>
    </html>
  );
}
