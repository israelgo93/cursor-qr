import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LIGHT_LOGO_SRC } from "@/lib/theme";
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
  title: "Cursor QR · referrals y enlaces personalizados",
  description:
    "Generador bilingüe para crear códigos QR imprimibles para referrals de Cursor y enlaces personalizados.",
  icons: {
    icon: LIGHT_LOGO_SRC,
    apple: LIGHT_LOGO_SRC,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[color:var(--background)]">{children}</body>
    </html>
  );
}
