import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Épicurien | Fine Dining Restaurant",
  description: "Experience Michelin-star craftsmanship in an intimate, luxurious setting. Indulge in culinary artistry at Épicurien - Paris's premier fine dining destination.",
  keywords: ["fine dining", "restaurant", "Michelin star", "Paris", "French cuisine", "luxury dining"],
  openGraph: {
    title: "Épicurien | Fine Dining Restaurant",
    description: "Experience Michelin-star craftsmanship in an intimate, luxurious setting.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        width: 1920,
        height: 1080,
        alt: "Épicurien Restaurant Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Épicurien | Fine Dining Restaurant",
    description: "Experience Michelin-star craftsmanship in an intimate, luxurious setting.",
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
        className={`${cormorant.variable} ${inter.variable} antialiased bg-[#0A0A0A] text-white`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
