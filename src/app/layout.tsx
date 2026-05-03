import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BOSSA NOVA Grill | Brazilian Steakhouse Zurich",
  description:
    "Authentic Brazilian Rodizio experience in the heart of Zurich. Premium cuts, live music, and unforgettable atmosphere.",
  keywords: [
    "BOSSA NOVA Grill",
    "Brazilian steakhouse",
    "Rodizio",
    "Zurich restaurant",
    "premium cuts",
    "live music",
  ],
  authors: [{ name: "BOSSA NOVA Grill" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "BOSSA NOVA Grill | Brazilian Steakhouse Zurich",
    description:
      "Authentic Brazilian Rodizio experience in the heart of Zurich. Premium cuts, live music, and unforgettable atmosphere.",
    siteName: "BOSSA NOVA Grill",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
