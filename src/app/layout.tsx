import type { Metadata } from "next";
import { Lexend, Noto_Sans_Arabic, Cairo, Tajawal } from "next/font/google";
import Head from "next/head";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-sans-arabic",
});

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  variable: "--font-tajawal",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "إدارة المقصف المدرسي",
  description: "نظام لإدارة المقصف المدرسي",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined"
        />
      </head>
      <body
        className={`${lexend.variable} ${notoSansArabic.variable} ${cairo.variable} ${tajawal.variable} font-display bg-background-light dark:bg-background-dark text-text-light-primary dark:text-text-dark-primary`}
      >
        {children}
      </body>
    </html>
  );
}
