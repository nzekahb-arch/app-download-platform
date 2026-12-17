import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://appshelf.example"),
  title: {
    default: "AppShelf — Apps worth keeping",
    template: "%s | AppShelf",
  },
  description:
    "Discover thoughtful Android apps, explore what they do, and find the right download for your device.",
  applicationName: "AppShelf",
  keywords: ["Android apps", "APK downloads", "app directory"],
  openGraph: {
    title: "AppShelf — Apps worth keeping",
    description: "A better home for discovering useful Android apps.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
