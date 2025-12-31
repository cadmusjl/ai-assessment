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
  title: "AI Readiness Assessment for GovCon Firms | Innovix Dynamix",
  description:
    "Assess your government contracting firm's AI readiness in 5 minutes. Get a free score and detailed roadmap to win AI contracts.",
  keywords: [
    "AI readiness",
    "government contracting",
    "GovCon",
    "AI assessment",
    "federal contracts",
    "AI capabilities",
  ],
  authors: [{ name: "Innovix Dynamix" }],
  openGraph: {
    title: "Is Your GovCon Firm Ready for AI Contracts?",
    description:
      "5-minute assessment. Free score. Detailed roadmap for $99. Assess your AI readiness today.",
    type: "website",
    locale: "en_US",
    siteName: "AI Readiness Assessment",
  },
  twitter: {
    card: "summary_large_image",
    title: "Is Your GovCon Firm Ready for AI Contracts?",
    description:
      "5-minute assessment. Free score. Detailed roadmap for $99. Assess your AI readiness today.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
