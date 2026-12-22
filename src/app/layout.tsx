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
  title:
    "Rising Sun Konveksi Jember — Buat PDH, PDL, Kaos Custom, Vest & Lanyard",
  description:
    "Konveksi apparel custom modern di Jember. Melayani pembuatan PDH/PDL organisasi, kaos event mulai 60K, vest KKN, jersey full print, dan lanyard mulai 5K. Pengiriman se-Indonesia.",
  keywords: [
    "Konveksi Jember",
    "Konveksi PDH Jember",
    "Buat Vest KKN Jember",
    "Kaos Custom Jember",
    "Lanyard Murah Jember",
    "Rising Sun Konveksi",
  ],
  openGraph: {
    title:
      "Rising Sun Konveksi Jember — Buat PDH, PDL, Kaos Custom, Vest & Lanyard",
    description:
      "Konveksi apparel custom modern di Jember. Min. order santai 12 pcs, bahan nggak asal, detail presisi, kirim se-Indonesia.",
    type: "website",
    locale: "id_ID",
    siteName: "Rising Sun Konveksi Jember",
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
