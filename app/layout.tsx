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
  metadataBase: new URL("https://devotedayush.github.io/"),
  title: "Ayushman — Aspiring to be a human",
  description:
    "A public record of what Ayushman is attempting, producing, and learning—updated weekly.",
  alternates: {
    canonical: "/ayushman-human/",
  },
  openGraph: {
    title: "Ayushman — Aspiring to be a human",
    description:
      "A public record of what I’m attempting, producing, and learning—updated weekly.",
    type: "website",
    url: "/ayushman-human/",
    images: [{ url: "/ayushman-human/og.png", width: 1729, height: 910, alt: "Ayushman — Aspiring to be a human" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayushman — Aspiring to be a human",
    description: "A personal R&D log, updated weekly.",
    images: ["/ayushman-human/og.png"],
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
