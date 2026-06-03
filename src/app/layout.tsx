import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Mulish } from "next/font/google";



export const metadata: Metadata = {
  title: 'ForexPro Insights | Master Your Trading Journey',
  description: 'Unlock profitable forex trading with expert mentorship, VIP signals, account management, and comprehensive courses. Subscribe with crypto or PayPal.',
  keywords: ["forex trading, trading signals, account management, forex courses, crypto payments, paypal, trading updates, mentorship, discord trading, facebook trading, twitter trading, financial education"],
  openGraph: {
    "title": "ForexPro Insights | Master Your Trading Journey",
    "description": "Unlock profitable forex trading with expert mentorship, VIP signals, account management, and comprehensive courses. Subscribe with crypto or PayPal.",
    "url": "https://forexproinsights.com",
    "siteName": "ForexPro Insights",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/wooden-library-campus-with-huge-database-collection-study-books_482257-127027.jpg",
        "alt": "Modern trading desk with live forex charts"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "ForexPro Insights | Master Your Trading Journey",
    "description": "Unlock profitable forex trading with expert mentorship, VIP signals, account management, and comprehensive courses. Subscribe with crypto or PayPal.",
    "images": [
      "http://img.b2bpic.net/free-photo/wooden-library-campus-with-huge-database-collection-study-books_482257-127027.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${mulish.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
