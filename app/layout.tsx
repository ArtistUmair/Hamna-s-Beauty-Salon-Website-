import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hamnas-beauty-salon.vercel.app"),
  applicationName: "Hamna's Beauty Salon & Bridal Studio",
  title: {
    default:
      "Hamna's Beauty Salon & Bridal Studio | Beauty Salon in Johar Town Lahore",
    template: "%s | Hamna's Beauty Salon"
  },
  description:
    "Hamna's Beauty Salon & Bridal Studio in Johar Town, Lahore offers bridal makeup, party makeup, hair styling, facial care, threading, waxing, manicure, pedicure, and beauty salon services.",
  keywords: [
    "Beauty salon in Johar Town",
    "Bridal makeup in Lahore",
    "Beauty salon in Lahore",
    "Bridal studio in Johar Town",
    "Hamna's Beauty Salon"
  ],
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  },
  formatDetection: {
    telephone: true,
    address: true
  },
  openGraph: {
    title: "Hamna's Beauty Salon & Bridal Studio",
    description:
      "Elegant bridal makeup, party makeup, hair styling, and beauty salon services in Johar Town, Lahore.",
    type: "website",
    locale: "en_PK",
    images: [
      {
        url: "/images/hero-salon.jpg",
        width: 1200,
        height: 800,
        alt: "Hamna's Beauty Salon and Bridal Studio in Lahore"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamna's Beauty Salon & Bridal Studio",
    description:
      "Bridal makeup and beauty salon services in Johar Town, Lahore.",
    images: ["/images/hero-salon.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
