import type { Metadata } from "next";
import { Press_Start_2P, Inter } from "next/font/google";
import "./globals.css";

const pixelFont = Press_Start_2P({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  variable: "--font-pixel",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
});

import type { Viewport } from "next";

export const metadata: Metadata = {
  title: "🍄 Лёгкий Путь — Бросить курить",
  description: "8-bit приключение к свободе от курения",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${pixelFont.variable} ${inter.variable} h-full`}>
      <body className={`min-h-full flex flex-col bg-background text-foreground ${pixelFont.className}`}>
        {children}
        <CravingTrackerWrapper />
      </body>
    </html>
  );
}

import CravingTrackerWrapper from '@/components/CravingTrackerWrapper';
