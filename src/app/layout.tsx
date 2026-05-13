import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Klartext — Your money, explained honestly.",
  description:
    "Klartext connects to your bank, analyses your spending, and tells you exactly where your financial trajectory leads — with concrete actions to improve it.",
  applicationName: "Klartext",
  authors: [{ name: "Next Aether Cloud" }],
  keywords: ["finance", "budget", "spending", "savings", "personal finance"],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F2EC" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0B0E" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={onest.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
