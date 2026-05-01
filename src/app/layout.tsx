import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inbeat — Feel Every Beat, Offline & Free",
  description:
    "Inbeat is a premium music streaming app for Android. Download songs for offline play, get AI-powered playlists tuned to your mood, sync karaoke lyrics live, and discover your music DNA. Free. No subscription.",
  keywords: [
    "music app", "offline music", "android music player", "karaoke lyrics",
    "AI playlist", "mood music", "free music streaming", "download music offline", "inbeat",
  ],
  authors: [{ name: "Inbeat" }],
  creator: "Inbeat",
  publisher: "Inbeat",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://inbeat.app",
    siteName: "Inbeat",
    title: "Inbeat — Feel Every Beat, Offline & Free",
    description:
      "Premium Android music app with offline downloads, AI mood playlists, live karaoke lyrics & more. Download the APK free.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Inbeat Music App" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inbeat — Feel Every Beat, Offline & Free",
    description: "Premium Android music with offline downloads, AI mood playlists, live karaoke lyrics & more.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  metadataBase: new URL("https://inbeat.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Epilogue (display) + Manrope (body) — Obsidian Groove design system */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Epilogue:wght@700;800;900&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MusicApplication",
              "name": "Inbeat",
              "operatingSystem": "Android",
              "applicationCategory": "MultimediaApplication",
              "description": "Premium Android music streaming app with offline downloads and AI mood playlists.",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            }),
          }}
        />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
