import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rivaem.com"),
  title: "Rivaem — fashion and lifestyle technology, end to end",
  description:
    "Rivaem is a parent company in fashion and lifestyle: the software sellers trade on, the factory that makes the garments, and its own retail brands.",
  openGraph: {
    title: "Rivaem — fashion and lifestyle technology, end to end",
    description:
      "Software, manufacturing and in-house brands for sellers, brand owners and creators.",
    url: "https://rivaem.com",
    siteName: "Rivaem",
    type: "website",
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Rivaem" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/share.jpg"],
  },
  icons: { icon: "/logos/rivaem.avif" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="sharp"
      data-buttons="solid"
      className={inter.variable}
    >
      <head>
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
      </head>
      <body>{children}</body>
    </html>
  );
}
