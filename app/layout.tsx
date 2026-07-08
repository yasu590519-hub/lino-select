import { CartProvider } from "@/context/CartContext";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lino-select | 毎日に、少しだけ特別な美容時間を。",
  description:
    "Lino-selectは、韓国で愛される美容アイテムを中心に、毎日のセルフケアを少し特別にする美容セレクトブランドです。",
  openGraph: {
    title: "Lino-select",
    description:
      "毎日に、少しだけ特別な美容時間を。",
    type: "website",
    locale: "ja_JP",
    siteName: "Lino-select",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}