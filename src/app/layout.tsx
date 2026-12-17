import type { Metadata } from "next";
import { Archivo, Newsreader, IBM_Plex_Mono } from "next/font/google";
import { LocaleProvider } from "@/context/LocaleContext";
import "@/styles/globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.100kraft.com"),
  title: "100KRAFT® — Bağımsız Ürün Tasarım ve Üretim Stüdyosu | Antalya",
  description:
    "Karo mobilyalar (Y & H Koleksiyonları), dökme beton duvar panelleri, koleksiyon heykelleri, aydınlatma ve özel küçük seri üretim. Tasarımdan son dokunuşa Antalya’da üretilen fiziksel objeler.",
  keywords: [
    "100KRAFT",
    "karo sehpa",
    "Y koleksiyon yan sehpa",
    "H koleksiyon orta sehpa",
    "tile furniture",
    "beton duvar paneli",
    "silikon kalıp döküm",
    "endüstriyel ürün tasarımı",
    "Antalya tasarım stüdyosu",
    "koleksiyon heykel",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "100KRAFT® — Dokunulmak İçin Üretildi.",
    description:
      "Objeler, karo mobilya, dökme beton yüzeyler ve koleksiyon tasarımı. Antalya merkezli bağımsız ürün tasarım stüdyosu.",
    type: "website",
    locale: "tr_TR",
    alternateLocale: "en_US",
    images: [
      {
        url: "/media/objects/y-table-main.webp",
        width: 1080,
        height: 1440,
        alt: "100KRAFT 100 Tiles — Y Koleksiyon Yan Sehpa",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DesignStudio",
  name: "100KRAFT",
  url: "https://www.100kraft.com",
  email: "burak@100kraft.com",
  telephone: "+90-545-590-25-06",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Antalya",
    addressCountry: "TR",
  },
  sameAs: [
    "https://www.instagram.com/100kraft/",
    "https://store.100kraft.com/",
  ],
  founder: [
    { "@type": "Person", name: "Burak Yüzgüç", jobTitle: "Industrial Designer" },
    { "@type": "Person", name: "Selin Minta", jobTitle: "Industrial Designer" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${archivo.variable} ${newsreader.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
