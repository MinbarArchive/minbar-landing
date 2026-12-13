import type { Metadata } from "next";
import { MaintenanceGate } from "@/components/maintenance-gate";
import { loadMaintenanceState } from "@/lib/maintenance";
import "./globals.css";

const description = "Архив пятничных хутб. Найдите запись по городу, мечети, языку или имени имама.";

export const metadata: Metadata = {
  metadataBase: new URL("https://minbararhive.ru"),
  title: { default: "Minbar — Архив хутб", template: "%s — Minbar" },
  description,
  openGraph: { title: "Minbar — Архив хутб", description, type: "website", images: [{ url: "/og.png", width: 1731, height: 909, alt: "Minbar — Архив хутб" }] },
  twitter: { card: "summary_large_image", title: "Minbar — Архив хутб", description, images: ["/og.png"] },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const maintenance = await loadMaintenanceState();

  return (
    <html lang="ru">
      <body>
        <MaintenanceGate state={maintenance}>{children}</MaintenanceGate>
      </body>
    </html>
  );
}
