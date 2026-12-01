import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { Providers } from "@/app/providers";
import { defaultLocale, isAppLocale } from "@/shared/i18n/config";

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
    <html lang={locale}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
