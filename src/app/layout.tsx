import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import { Opening } from "@/components/Opening";
import { PageMotionProvider } from "@/components/PageMotionProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.konveksirisingsun.my.id"),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Konveksi Jember Custom PDH, Kaos & Lanyard | Rising Sun",
    template: "%s | Rising Sun Konveksi Jember",
  },
  description:
    "Konveksi Jember modern untuk PDH/PDL organisasi, kaos event mulai 60K, vest KKN, jersey full print, dan lanyard mulai 5K. Kirim ke seluruh Indonesia.",
  keywords: [
    "Konveksi Jember",
    "Konveksi PDH Jember",
    "Buat Vest KKN Jember",
    "Kaos Custom Jember",
    "Lanyard Murah Jember",
    "Rising Sun Konveksi",
  ],
  openGraph: {
    title: "Konveksi Jember Custom PDH, Kaos & Lanyard | Rising Sun",
    description:
      "Konveksi Jember modern dengan min. order 12 pcs, bahan berkualitas (Nagata Drill, Combed 24s/30s), bordir presisi, dan pengiriman se-Indonesia.",
    url: "https://www.konveksirisingsun.my.id",
    type: "website",
    locale: "id_ID",
    siteName: "Rising Sun Konveksi Jember",
    images: [
      {
        url: "/images/logo-risingsun.png",
        width: 1200,
        height: 630,
        alt: "Rising Sun Konveksi Jember — Custom Apparel & Merchandise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Konveksi Jember Custom PDH, Kaos & Lanyard | Rising Sun",
    description:
      "Konveksi Jember modern untuk PDH/PDL, kaos event, vest KKN, jersey, dan lanyard. Min. order 12 pcs, kirim se-Indonesia.",
    images: ["/images/logo-risingsun.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-linen text-espresso font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-linen"
        >
          Langsung ke konten utama
        </a>
        <Opening />
        <PageMotionProvider>{children}</PageMotionProvider>
      </body>
    </html>
  );
}
