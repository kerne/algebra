import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque, Lora } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import "mafs/core.css";
import { NavBar } from "@/components/molecules/NavBar";
import { SWUpdateBanner } from "@/components/atoms/SWUpdateBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#6366f1",
};

export const metadata: Metadata = {
  title: "Álgebra Baldor",
  description: "Dominá el Álgebra de Baldor en 3 meses",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Álgebra Baldor",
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
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} ${lora.variable} h-full`}
    >
      <body className="min-h-full flex flex-col pb-16 bg-[--bg] text-[--text-primary]">
        <SWUpdateBanner />
        <div className="mx-auto w-full max-w-2xl px-4 md:max-w-3xl flex-1 flex flex-col">
          {children}
        </div>
        <NavBar />
      </body>
    </html>
  );
}
