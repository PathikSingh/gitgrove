import type { Metadata } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { cn } from "@/lib/utils/cn";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gitgrove.dev"),
  title: {
    default: "GitGrove",
    template: "%s | GitGrove",
  },
  description: "Explore any GitHub profile as a cinematic living forest and graveyard.",
  applicationName: "GitGrove",
  openGraph: {
    title: "GitGrove",
    description: "Your code, alive and dead.",
    url: "https://gitgrove.dev",
    siteName: "GitGrove",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitGrove",
    description: "Your code, alive and dead.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(geist.variable, jetbrainsMono.variable, instrumentSerif.variable, "bg-night text-foreground antialiased")}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
