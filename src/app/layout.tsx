import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lakshit Choudhary — Portfolio",
  description:
    "ECE Undergrad @ NIT Jalandhar. Builder, explorer, and creator at the intersection of hardware and software.",
  keywords: ["Lakshit Choudhary", "Portfolio", "NIT Jalandhar", "ECE", "Kinetix AI"],
  openGraph: {
    title: "Lakshit Choudhary — Portfolio",
    description: "ECE Undergrad @ NIT Jalandhar. Builder & Explorer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* load fonts at runtime from CDN instead of build-time download */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise">{children}</body>
    </html>
  );
}
