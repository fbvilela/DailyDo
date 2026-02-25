import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { BottomNav } from "@/components/layout/bottom-nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dollar-a-Day",
  description: "Chore tracker for kids - earn $1 a day!",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} bg-gray-50 font-sans antialiased`}>
        <main className="mx-auto min-h-screen max-w-lg pb-20">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
