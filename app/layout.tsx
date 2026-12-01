import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { config } from "@/lib/config";


const title = `Salon Website for Beauty Parlors & Ladies' Salons | ${config.price} | ${config.brand}`;
const description = `A complete, mobile-friendly website for your beauty parlor or female salon, ready in ${config.deliveryTime}. One flat price, free 30-minute call.`;

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", url: config.siteUrl },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#fff8f5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
