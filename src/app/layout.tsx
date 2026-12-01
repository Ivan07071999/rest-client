import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { Providers } from "@/app/providers";
import { defaultLocale, isAppLocale } from "@/shared/i18n/config";
import "./globals.css";

const sans = Geist({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "REST Client",
  description:
    "A small HTTP client for sending requests and reading responses.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerStore = await headers();
  const requested = headerStore.get("X-NEXT-INTL-LOCALE");
  const locale =
    requested && isAppLocale(requested) ? requested : defaultLocale;

  return (
    <html lang={locale} className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
