import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header, Footer, WhatsAppFloat } from "@/components/ui";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Kasana Real Estate | DHA Gujranwala Plots & Sector Rates",
  description:
    "Kasana Real Estate — buy and sell plots in DHA Gujranwala. Sector-wise price ranges, plots for sale, and honest guidance. Call or WhatsApp +92 302 9293099.",
  keywords: ["Kasana Real Estate", "DHA Gujranwala plots", "DHA Gujranwala sector rates", "5 Marla plot DHA Gujranwala", "10 Marla plot DHA Gujranwala", "1 Kanal plot DHA Gujranwala", "buy plot Gujranwala"],
  openGraph: {
    title: "Kasana Real Estate | DHA Gujranwala Plots & Sector Rates",
    description: "Plots for sale and sector-wise price ranges in DHA Gujranwala, with honest buying and selling guidance.",
    type: "website",
    images: ["/logo.jpg"],
  },
  icons: { icon: "/logo.jpg", shortcut: "/logo.jpg", apple: "/logo.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={geistSans.variable}>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
