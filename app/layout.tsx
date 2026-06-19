import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://humanwrite.app"),
  title: {
    default: "HumanWrite — AI Text Humanizer",
    template: "%s | HumanWrite",
  },
  description:
    "Transform AI-generated text into natural, undetectable human writing in seconds. Bypass AI detectors with HumanWrite — the #1 AI humanizer tool.",
  keywords: [
    "AI humanizer",
    "AI text humanizer",
    "bypass AI detection",
    "ChatGPT humanizer",
    "undetectable AI writing",
    "humanize AI text",
    "GPT humanizer",
    "AI writing tool",
  ],
  authors: [{ name: "HumanWrite" }],
  creator: "HumanWrite",
  openGraph: {
    title: "HumanWrite — AI Text Humanizer",
    description:
      "Transform AI-generated text into natural, undetectable human writing in seconds.",
    type: "website",
    url: "/",
    siteName: "HumanWrite",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HumanWrite — AI Text Humanizer",
    description:
      "Transform AI-generated text into natural, undetectable human writing in seconds.",
    creator: "@humanwrite",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="dark">
        <body className={`${outfit.variable} ${inter.variable} antialiased`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
