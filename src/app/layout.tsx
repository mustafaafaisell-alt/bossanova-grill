import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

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
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
          />
          {children}
          <Toaster position="top-center" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
