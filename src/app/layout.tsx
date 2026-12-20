import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/root/theme-provider";
import "./globals.css";
import Footer from "@/components/root/footer";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/root/navbar";
import Sprinkles from "@/components/root/sprinkles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = process.env.SITE_URL || (domain && `https://${domain}`);

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  openGraph: { type: "website", siteName: "Saif Ur Rehman" },
  twitter: { card: "summary_large_image" },
  title: "Saif Ur Rehman | Web & Mobile Developer",
  description: "Explore Saif Ur Rehman’s web and mobile apps, developer tools, and AI integrations. Based in Sargodha, Pakistan.",
  authors: [{ name: "Saif Ur Rehman", url: "https://github.com/SaifIsCoder" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} isolate antialiased`}
      >
        <ThemeProvider>
          <Sprinkles />
          <Navbar />
          {children}
          <Toaster />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
