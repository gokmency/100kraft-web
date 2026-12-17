import type { Locale } from "@/context/LocaleContext";

export interface BilingualText {
  tr: string;
  en: string;
}

export interface ObjectItem {
  id: string;
  code: string;
  name: BilingualText;
  category: BilingualText;
  collectionId: "tile" | "concrete" | "collectibles" | "small" | "lighting";
  dimensions: string;
  material: BilingualText;
  finish: BilingualText;
  year: string;
  accent: string;
  primaryImage: string;
  hoverImage: string;
  gallery: string[];
  reel?: string;
  summary: BilingualText;
  details: BilingualText;
  actionType: "dm" | "store" | "configurator";
  actionUrl: string;
  secondaryActionUrl?: string;
  span: "lead" | "tall" | "wide" | "square";
}

export interface ArchiveItem {
  id: string;
  title: BilingualText;
  category: BilingualText;
  price?: string;
  image: string;
  storeUrl: string;
}

export interface CollectionCategory {
  id: "tile" | "concrete" | "collectibles" | "small" | "lighting";
  index: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  countLabel: BilingualText;
  leadImage: string;
  thumbImages: string[];
  swatches: { name: BilingualText; hex: string }[];
  featuredPieces: BilingualText[];
  ctaLabel: BilingualText;
  ctaUrl: string;
  ctaExternal: boolean;
}

export interface ProcessStep {
  step: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  materials: BilingualText;
  image: string;
  reel?: string;
}

export interface ServiceItem {
  index: string;
  id: string;
  title: BilingualText;
  tagline: BilingualText;
  description: BilingualText;
  deliverables: BilingualText[];
  leadTime: BilingualText;
}

export interface JournalPost {
  id: string;
  date: string;
  tag: BilingualText;
  caption: BilingualText;
  image: string;
  reel?: string;
  aspect: "portrait" | "square" | "landscape";
  url: string;
}

export const SITE_LINKS = {
  instagram: "https://www.instagram.com/100kraft/",
  store: "https://store.100kraft.com/",
  configurator: "https://www.100kraft.com/kendin-yap",
  email: "burak@100kraft.com",
  whatsapp: "https://wa.me/905455902506",
  phoneDisplay: "+90 545 590 25 06",
};

export const UI_COPY = {
  nav: {
    objects: { tr: "Objeler", en: "Objects" },
    collections: { tr: "Koleksiyonlar", en: "Collections" },
    process: { tr: "Üretim", en: "Process" },
    custom: { tr: "Özel Üretim", en: "Custom" },
    journal: { tr: "Günlük", en: "Journal" },
    store: { tr: "Mağaza", en: "Store" },
    startProject: { tr: "Proje Başlat", en: "Start a Project" },
    menu: { tr: "Menü", en: "Menu" },
    close: { tr: "Kapat", en: "Close" },
  },
  hero: {
    eyebrow: {
      tr: "ENDÜSTRİYEL TASARIM & ÜRETİM STÜDYOSU · ANTALYA",
      en: "PRODUCT DESIGN & FABRICATION STUDIO · ANTALYA",
    },
    headlineLine1: { tr: "DOKUNULMAK", en: "MADE TO BE" },
    headlineLine2: { tr: "İÇİN ÜRETİLDİ.", en: "TOUCHED." },
    subline: {
      tr: "Objeler, karo mobilya ve koleksiyon tasarımı.",
      en: "Objects, furniture & collectible design.",
    },
    ctaPrimary: { tr: "İşleri keşfet", en: "Explore our work" },
    ctaSecondary: { tr: "Proje başlat", en: "Start a project" },
    controls: {
      yTable: { tr: "Y Sehpa", en: "Y-Table" },
      hTable: { tr: "H Orta Sehpa", en: "H-Table" },
      explode: { tr: "Katmanları Ayır", en: "Explode View" },
      assemble: { tr: "Birleştir", en: "Assemble" },
      dragHint: { tr: "Sürükle · Döndür · İncele", en: "Drag · Orbit · Inspect" },
      loading3d: { tr: "3D Obje Yükleniyor", en: "Loading 3D Object" },
      specNote: {
        y: {
          tr: "100 TILES · Y KOLEKSİYON · 40×40×50 CM · 10×10 CM VİTRA KARO",
          en: "100 TILES · Y COLLECTION · 40×40×50 CM · 10×10 CM GLAZED TILE",
        },
        h: {
          tr: "100 TILES · H KOLEKSİYON · 80×80×40 CM · 10×10 CM VİTRA KARO",
          en: "100 TILES · H COLLECTION · 80×80×40 CM · 10×10 CM GLAZED TILE",
        },
      },
      finishes: [
        {
          id: "cobalt" as const,
          label: { tr: "Akdeniz Kobalt", en: "Mediterranean Cobalt" },
          hex: "#183563",
        },
        {
          id: "taupe" as const,
          label: { tr: "Kumtaşı Vizon", en: "Warm Sandstone" },
          hex: "#9B846C",
        },
        {
          id: "terracotta" as const,
          label: { tr: "Antalya Terakota", en: "Antalya Terracotta" },
          hex: "#B55A49",
        },
        {
          id: "concrete" as const,
          label: { tr: "Ham Beton", en: "Raw Concrete" },
          hex: "#94908A",
        },
      ],
    },
    bridge: {
      eyebrow: {
        tr: "3D ÇİZİMDEN FİZİKSEL GERÇEKLİĞE",
        en: "FROM CAD GEOMETRY TO PHYSICAL MASS",
      },
      title: {
        tr: "Ekranda gördüğünüz her piksel, atölyede tek tek örülen gerçek bir 10×10 cm seramik karodur.",
        en: "Every geometric plane on screen becomes a hand-laid 10×10 cm ceramic tile in our Antalya workshop.",
      },
      body: {
        tr: "100KRAFT yalnızca 3D baskı alan bir servis değildir; tasarlayan, kalıbını döken, ahşap iskelet kuran ve elde yüzey bitiren bağımsız bir fiziksel obje stüdyosudur.",
        en: "100KRAFT is not a print-on-demand bureau. We are an independent industrial design and fabrication studio crafting tactile furniture, architectural concrete, and limited collectible objects.",
      },
      ctaConfigurator: {
        tr: "Kendi Karo Mobilyanı 3D Tasarla",
        en: "Open 3D Tile Configurator",
      },
    },
  },
  sections: {
    selectedObjects: {
      index: "02",
      eyebrow: { tr: "SEÇİLİ OBJELER", en: "SELECTED OBJECTS" },
      title: {
        tr: "İlk bakışta sahip olmak isteyeceğiniz parçalar.",
        en: "Physical objects crafted with unmistakable weight.",
      },
      lead: {
        tr: "Seramik karolar, ham beton dökümler ve el işçiliği heykeller. Her parça Antalya’daki tek tezgâhtan çıkar.",
        en: "Glazed ceramic tiles, cast architectural concrete, and hand-patinated sculptures. Every edition leaves one workbench in Antalya.",
      },
      archiveTitle: {
        tr: "Mağaza & Arşiv Seçkisi",
        en: "Store & Archive Editions",
      },
      archiveSubtitle: {
        tr: "store.100kraft.com üzerinden hemen sipariş edilebilen önceki stüdyo serileri",
        en: "Earlier studio editions available directly via store.100kraft.com",
      },
      visitStore: { tr: "Mağazaya Git", en: "Visit Store" },
      inspectObject: { tr: "Objeyi İncele", en: "Inspect Object" },
    },
    collections: {
      index: "03",
      eyebrow: { tr: "KOLEKSİYON KATALOĞU", en: "COLLECTIONS CATALOG" },
      title: {
        tr: "Malzemeye göre beş disiplin.",
        en: "Five tactile disciplines of form & material.",
      },
      lead: {
        tr: "Her koleksiyon kendi hammaddesinin karakterini taşır: parlak seramik sırlar, gözenekli ham beton, mat reçine ve sıcak ceviz ağacı.",
        en: "We never force one palette across different objects. Glazed ceramic, porous cast concrete, resin, and oiled walnut define each collection.",
      },
      piecesLabel: { tr: "Öne Çıkan Parçalar", en: "Signature Pieces" },
      materialsLabel: { tr: "Malzeme Paleti", en: "Material Swatches" },
    },
    behindObject: {
      index: "04",
      eyebrow: { tr: "OBJE ARKASI", en: "BEHIND THE OBJECT" },
      title: {
        tr: "Tek atölyede altı aşama.",
        en: "One workshop. Six physical stages.",
      },
      lead: {
        tr: "Eskiz defterinden Rhino 3D modellemeye, bambu yazıcı tablasından silikon kalıba, beton dökümden süngerle derz silmeye kadar her adım aynı odada geçer.",
        en: "From pencil sketch on raw MDF to Rhino CAD, additive master printing, translucent silicone tooling, concrete pouring, and hand grouting.",
      },
      foundersLabel: { tr: "KURUCU TASARIMCILAR", en: "STUDIO FOUNDERS" },
      foundersBio: {
        tr: "Antalya’da iki endüstriyel tasarımcı — Burak Yüzgüç (Yeditepe Ünv.) ve Selin Minta (Selçuk Ünv.) — tarafından kuruldu ve yönetiliyor.",
        en: "Founded and run in Antalya by industrial designers Burak Yüzgüç (Yeditepe Univ.) and Selin Minta (Selçuk Univ.).",
      },
    },
    customCreations: {
      index: "05",
      eyebrow: { tr: "ÖZEL ÜRETİM & DANIŞMANLIK", en: "CUSTOM CREATIONS" },
      title: {
        tr: "Markalar ve mimari mekanlar için küçük seri üretim.",
        en: "Bespoke objects & small-batch manufacturing.",
      },
      lead: {
        tr: "Kendi koleksiyonlarımızı ürettiğimiz tezgâh, markanızın fiziksel ürünü veya mekanınıza özel parçalar için de çalışır. Tek prototipten sınırlı seriye.",
        en: "The same studio bench behind our collections partners with architects, hospitality brands, and studios—from one functional prototype to small-batch casting.",
      },
      deliverablesLabel: { tr: "Teslimatlar", en: "Deliverables" },
      leadTimeLabel: { tr: "Tahmini Süre", en: "Typical Lead Time" },
      startWithService: { tr: "Bu hizmetle proje başlat", en: "Start brief with this service" },
    },
    journal: {
      index: "06",
      eyebrow: { tr: "ATÖLYE GÜNLÜĞÜ · @100KRAFT", en: "STUDIO JOURNAL · @100KRAFT" },
      title: {
        tr: "Tezgâhtan son kareler.",
        en: "Straight from the workbench.",
      },
      lead: {
        tr: "Kalıptan yeni çıkmış beton dökümler, VitrA karo denemeleri, derz mesaileri ve sınırlı koleksiyon duyuruları.",
        en: "Freshly unmolded concrete surfaces, ceramic glaze tests, grouting sessions, and edition drops straight from Instagram.",
      },
      followIg: { tr: "@100kraft Instagram’da Takip Et", en: "Follow @100kraft on Instagram" },
      hoverPlayHint: { tr: "Video önizleme için üzerine gelin", en: "Hover or tap to preview reel" },
    },
    cta: {
      index: "07",
      eyebrow: { tr: "PROJE BAŞLAT · 2 İŞ GÜNÜ İÇİNDE DÖNÜŞ", en: "COMMISSION & INQUIRY" },
      title: {
        tr: "BİR FİKRİN Mİ VAR? GERÇEĞE DÖNÜŞTÜRELİM.",
        en: "HAVE AN IDEA? LET'S MAKE IT REAL.",
      },
      lead: {
        tr: "Özel ölçü bir karo sehpa, mimari beton duvar panelleri veya sıfırdan ürün tasarımı. Eskizini ya da fikrini paylaş.",
        en: "Custom-dimension tile furniture, architectural concrete surfaces, or bespoke product design. Send your sketch, file, or brief.",
      },
      form: {
        nameLabel: { tr: "Ad Soyad / Marka", en: "Name / Studio" },
        namePlaceholder: { tr: "Örn. Deniz Kaya", en: "e.g. Deniz Kaya" },
        emailLabel: { tr: "E-posta", en: "Email" },
        emailPlaceholder: { tr: "ornek@studyo.com", en: "you@studio.com" },
        serviceLabel: { tr: "Proje Konusu", en: "Scope / Collection" },
        notesLabel: { tr: "Ölçü, Adet ve Fikir Notları", en: "Dimensions, Quantity & Brief" },
        notesPlaceholder: {
          tr: "Örn. 50×50 cm Kobalt Y Sehpa veya 40 adet özel beton tepsi...",
          en: "e.g. Custom Cobalt Y-Table dimensions, or 40 cast trays for a hotel...",
        },
        sendWhatsapp: { tr: "WhatsApp ile Gönder", en: "Send via WhatsApp" },
        sendEmail: { tr: "E-posta ile Gönder", en: "Send via Email" },
        copiedFeedback: {
          tr: "Proje özeti kopyalandı & e-posta istemciniz hazırlanıyor.",
          en: "Brief copied & opening your email draft.",
        },
      },
      footer: {
        location: { tr: "Antalya, Türkiye", en: "Antalya, Turkey" },
        tagline: {
          tr: "Tasarımdan kalıba, baskıdan son dokunuşa tek atölyede üretilen fiziksel objeler.",
          en: "Physical objects designed, molded, cast, and hand-finished under one roof in Antalya.",
        },
        backToTop: { tr: "Başa dön", en: "Back to top" },
      },
    },
  },
  modal: {
    dimensions: { tr: "Ölçüler", en: "Dimensions" },
    material: { tr: "Malzeme", en: "Material" },
    finish: { tr: "Yüzey / Bitiş", en: "Finish" },
    orderDm: { tr: "WhatsApp ile Sipariş & Bilgi", en: "Inquire via WhatsApp" },
    openStore: { tr: "Mağazada İncele", en: "View in Store" },
    openConfigurator: { tr: "3D Konfigüratörde Tasarla", en: "Customize in 3D" },
    watchReel: { tr: "Atölye Videosu", en: "Studio Reel" },
    viewPhotos: { tr: "Fotoğraflar", en: "Photos" },
  },
} as const;

export const SELECTED_OBJECTS: ObjectItem[] = [
  {
    id: "y-collection",
    code: "OBJ-01",
    name: {
      tr: "100 Tiles — Y Koleksiyon Yan Sehpa",
      en: "100 Tiles — Y Collection Side Table",
    },
    category: { tr: "Karo Mobilya", en: "Tile Furniture" },
    collectionId: "tile",
    dimensions: "40 × 40 × 50 cm · 10×10 cm Karo",
    material: {
      tr: "Sırlı VitrA Seramik Karo, CNC Kesim MDF İskelet, Pigmentli Derz",
      en: "Glazed Ceramic Tile, CNC MDF Core, Hand-Troweled Grout",
    },
    finish: { tr: "Parlak Akdeniz Kobalt Sır", en: "Glossy Mediterranean Cobalt Glaze" },
    year: "2026",
    accent: "#1C3B6E",
    primaryImage: "/media/objects/y-table-main.webp",
    hoverImage: "/media/objects/y-table-living.webp",
    gallery: [
      "/media/objects/y-table-main.webp",
      "/media/objects/y-table-detail.webp",
      "/media/objects/y-table-top.webp",
      "/media/objects/y-table-living.webp",
      "/media/objects/y-table-window.webp",
    ],
    reel: "/media/reels/y-showcase.mp4",
    summary: {
      tr: "Üstte dikey kitap cebi, altta konsol yatay nişiyle hem yan sehpa hem mimari bir saklama heykeli.",
      en: "Cantilevered ceramic geometry featuring an upper vertical book slot and a sweeping lower recess.",
    },
    details: {
      tr: "10×10 cm boyutunda parlak sırlı VitrA seramik karoların özel kesilmiş MDF taşıyıcı gövde üzerine tek tek yerleştirilip krem derz ile el işçiliğiyle doldurulmasıyla üretilir. Güneş ışığında cam gibi yansımalar üretir.",
      en: "Constructed by hand-laying 10×10 cm glazed ceramic tiles over a precision-joined architectural MDF carcass, finished with hand-sponged ivory grout joints that catch daylight across undulating ceramic reflections.",
    },
    actionType: "configurator",
    actionUrl: "https://www.100kraft.com/kendin-yap",
    secondaryActionUrl:
      "https://wa.me/905455902506?text=Merhaba%2C%20100%20Tiles%20Y%20Koleksiyon%20Yan%20Sehpa%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
    span: "lead",
  },
  {
    id: "h-collection",
    code: "OBJ-02",
    name: {
      tr: "100 Tiles — H Koleksiyon Orta Sehpa",
      en: "100 Tiles — H Collection Coffee Table",
    },
    category: { tr: "Karo Mobilya", en: "Tile Furniture" },
    collectionId: "tile",
    dimensions: "80 × 80 × 40 cm · 10×10 cm Karo",
    material: {
      tr: "Sırlı Seramik Karo, Yapısal MDF Çekirdek, El İşçiliği Derz",
      en: "Glazed Ceramic Tile, Structural Core, Hand-Sponged Grout",
    },
    finish: { tr: "Parlak Kumtaşı / Vizon Sır", en: "Glossy Warm Taupe / Sandstone Glaze" },
    year: "2026",
    accent: "#9E8770",
    primaryImage: "/media/objects/h-table-main.webp",
    hoverImage: "/media/objects/h-table-front.webp",
    gallery: [
      "/media/objects/h-table-main.webp",
      "/media/objects/h-table-front.webp",
      "/media/objects/h-table-top.webp",
      "/media/objects/h-table-living.webp",
      "/media/objects/h-table-detail.webp",
      "/media/objects/h-table-sun.webp",
    ],
    reel: "/media/reels/h-showcase.mp4",
    summary: {
      tr: "Geri çekilmiş merkezi sütun üzerinde havada süzülen 8×8 karo tabla ve dört taraflı dergi nişi.",
      en: "An 8×8 tile monolith hovering over a recessed structural core, creating a four-sided magazine channel.",
    },
    details: {
      tr: "80×80×40 cm oranlarıyla salonun merkezine ağırbaşlı bir mimari kütle kazandırır. Çevre boyunca uzanan iki karo derinliğindeki boşluk kitaplar, albümler ve dergiler için sergileme alanı sunar.",
      en: "Proportioned at 80×80×40 cm, the H Collection anchors living spaces with a continuous two-tile-deep perimeter shelf that keeps books and art volumes neatly tucked beneath the glazed top slab.",
    },
    actionType: "configurator",
    actionUrl: "https://www.100kraft.com/kendin-yap",
    secondaryActionUrl:
      "https://wa.me/905455902506?text=Merhaba%2C%20100%20Tiles%20H%20Koleksiyon%20Orta%20Sehpa%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
    span: "tall",
  },
  {
    id: "kenet-kutup-kirat",
    code: "OBJ-03",
    name: {
      tr: "KENET · KUTUP · KIRAT",
      en: "KENET · KUTUP · KIRAT",
    },
    category: { tr: "Beton & Duvar Tasarımı", en: "Concrete & Wall Design" },
    collectionId: "concrete",
    dimensions: "10 × 28 cm (Üçlü) · Özel Modüler Panel",
    material: {
      tr: "Silikon Kalıp Dökme Beton, 3D Baskı Mat Siyah Çerçeve",
      en: "Silicone-Cast Architectural Concrete, Matte Black Frame",
    },
    finish: { tr: "Doğal Gözenekli Ham Beton", en: "Raw Porous Mineral Concrete" },
    year: "2026",
    accent: "#8F8C86",
    primaryImage: "/media/objects/concrete-triptych.webp",
    hoverImage: "/media/objects/concrete-kirat.webp",
    gallery: [
      "/media/objects/concrete-triptych.webp",
      "/media/objects/concrete-kenet.webp",
      "/media/objects/concrete-kirat.webp",
      "/media/objects/concrete-packaged.webp",
      "/media/objects/concrete-box.webp",
      "/media/objects/concrete-colors.webp",
    ],
    reel: "/media/reels/concrete-wall.mp4",
    summary: {
      tr: "Betonun ham gücü, geometrinin keskin ışığıyla buluştu: Kenet, Kutup ve Kırat duvar serisi.",
      en: "Cast from studio-poured silicone molds into raw mineral concrete, revealing shifting architectural shadows.",
    },
    details: {
      tr: "Kendi ürettiğimiz master modellerden alınan esnek silikon kalıplara dökülen yüksek dayanımlı mineral harç, mikro hava kabarcıklarıyla her parçayı eşsiz kılar. Damgalı kraft kutularında teslim edilir.",
      en: "Each triptych panel is cast by hand in studio-made silicone molds. Subtle mineral micro-voids give every relief panel a one-of-one tactile grain inside custom 100KRAFT frames.",
    },
    actionType: "dm",
    actionUrl:
      "https://wa.me/905455902506?text=Merhaba%2C%20KENET%20-%20KUTUP%20-%20KIRAT%20beton%20duvar%20panelleri%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
    secondaryActionUrl: "https://store.100kraft.com/wall-decor-1-uclu",
    span: "wide",
  },
  {
    id: "fleck-collection",
    code: "OBJ-04",
    name: {
      tr: "FLECK Koleksiyonu & Takı Tepsileri",
      en: "FLECK Collection & Jewelry Trays",
    },
    category: { tr: "Küçük Objeler", en: "Small Objects" },
    collectionId: "small",
    dimensions: "≈ 21 × 14 × 2.8 cm",
    material: {
      tr: "Pigmentli Döküm Beton & Mineral Kompozit",
      en: "Hand-Pigmented Cast Concrete & Mineral Composite",
    },
    finish: { tr: "Ebru Efektli & Ham Kum Dokulu", en: "Marbled Pigments & Raw Cast Matte" },
    year: "2026",
    accent: "#B55A49",
    primaryImage: "/media/objects/fleck-raw.webp",
    hoverImage: "/media/objects/fleck-styled.webp",
    gallery: [
      "/media/objects/fleck-raw.webp",
      "/media/objects/fleck-styled.webp",
      "/media/objects/fleck-sage-crop.webp",
      "/media/objects/fleck-macro.webp",
      "/media/objects/parametric-trays.webp",
    ],
    reel: "/media/reels/fleck-collection.mp4",
    summary: {
      tr: "Parametrik oyuk geometrisi ve elde dökülen ebru lekeleriyle yüzük, anahtar ve günlük eşyalar için.",
      en: "Four organically divided pockets cast in marbled concrete and smooth mineral resin for daily essentials.",
    },
    details: {
      tr: "Grasshopper/CAD ortamında akışkan bölmelerle tasarlanan form, silikon kalıp ve ikili pigment dökümüyle ham betondan adaçayı-krem ve gül kurusu-beyaz mermerimsi varyasyonlara uzanır.",
      en: "Developed first as a generative pocket topology, then poured into silicone tooling using dual-pigment marbled concrete mixes—producing singular patterns across sage, rose clay, and raw stone.",
    },
    actionType: "dm",
    actionUrl:
      "https://wa.me/905455902506?text=Merhaba%2C%20FLECK%20koleksiyonu%20tak%C4%B1%20tepsileri%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
    span: "tall",
  },
  {
    id: "dr-doom-throne",
    code: "OBJ-05",
    name: {
      tr: "Dr. Doom’s Throne — Koleksiyon Tahtı",
      en: "Dr. Doom’s Throne — Collectible Sculpt",
    },
    category: { tr: "Koleksiyon & Heykel", en: "Collectibles & Sculptures" },
    collectionId: "collectibles",
    dimensions: "≈ 24 cm Yükseklik · Sınırlı Seri",
    material: {
      tr: "Yüksek Detay Biyopolimer & Reçine",
      en: "High-Detail Biopolymer & Sculpted Resin",
    },
    finish: { tr: "El Fırçası Eskitme Gümüş & Kurşuni Patina", en: "Hand-Brushed Gunmetal & Silver Patina" },
    year: "2026",
    accent: "#4A4D52",
    primaryImage: "/media/objects/dr-doom-throne.webp",
    hoverImage: "/media/objects/gothic-base.webp",
    gallery: [
      "/media/objects/dr-doom-throne.webp",
      "/media/objects/gothic-base.webp",
    ],
    reel: "/media/reels/dr-doom.mp4",
    summary: {
      tr: "Gotik rölyef detayları, aslan başlı kolçakları ve elde fırçalanmış metalik patinasıyla sergileme objesi.",
      en: "Gothic crest, lion-head armrests, diamond-tufted relief, and hand-brushed metallic dry-brushing.",
    },
    details: {
      tr: "Yüksek çözünürlüklü 3D üretim sonrası zımpara, astar ve çok katmanlı kuru fırça (dry-brush) gümüş eskitme tekniğiyle ağır dökme demir hissi kazanır.",
      en: "Printed at fine layer resolution and finished through multi-stage sanding, priming, and hand dry-brushing to evoke weathered cast iron and antique silver.",
    },
    actionType: "dm",
    actionUrl:
      "https://wa.me/905455902506?text=Merhaba%2C%20Dr.%20Doom%20koleksiyon%20taht%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
    span: "square",
  },
  {
    id: "sculptural-busts",
    code: "OBJ-06",
    name: {
      tr: "GÖKBÖRÜ & THE KING — Geometrik Heykeller",
      en: "GÖKBÖRÜ & THE KING — Geometric Busts",
    },
    category: { tr: "Koleksiyon & Heykel", en: "Collectibles & Sculptures" },
    collectionId: "collectibles",
    dimensions: "24 cm · Gizli Duvar Askılı",
    material: {
      tr: "Güçlendirilmiş Biyopolimer · Çok Katmanlı Patina",
      en: "Reinforced Biopolymer · Multi-Layer Patina",
    },
    finish: { tr: "Eskitme Bronz (Kurt) & Antik Gold/Kurşun (Aslan)", en: "Antique Bronze & Aged Gold Patina" },
    year: "2026",
    accent: "#8C6F47",
    primaryImage: "/media/objects/gokboru-wolf.webp",
    hoverImage: "/media/objects/the-king-lion.webp",
    gallery: [
      "/media/objects/gokboru-wolf.webp",
      "/media/objects/the-king-lion.webp",
      "/media/process/03-printing-king.webp",
    ],
    reel: "/media/reels/the-king-print.mp4",
    summary: {
      tr: "Göktürk/Runik çizgiler taşıyan Gökbörü kurt büstü ve fasetli yele geometrisiyle The King aslan heykeli.",
      en: "Low-poly facet geometry carved with ancient runes and hand-sponged antique bronze patina.",
    },
    details: {
      tr: "100KRAFT atölyesinde üretildikten sonra elle tesviye edilip sünger ve fırça darbeli antik bronz/altın patinayla mühürlenir. Arkasındaki gizli yuva ile tek vida üzerinde duvara asılır.",
      en: "Hand-sanded after printing and sealed with layered antique bronze and weathered gold patina under matte varnish. Ready to wall-mount or display on a plinth.",
    },
    actionType: "store",
    actionUrl: "https://store.100kraft.com/geometrik-kurt-duvar-heykeli-eskitme-bronz-24-cm",
    secondaryActionUrl: "https://store.100kraft.com/geometrik-aslan-duvar-heykeli-eskitme-gold-24-cm",
    span: "square",
  },
  {
    id: "lighting-concept",
    code: "OBJ-07",
    name: {
      tr: "Konsept Aydınlatma & Kamp Ateşi",
      en: "Sculptural Lighting & Campfire",
    },
    category: { tr: "Aydınlatma & Fonksiyonel Objeler", en: "Lighting & Functional" },
    collectionId: "lighting",
    dimensions: "Masaüstü / Ortam Aydınlatması",
    material: {
      tr: "Ceviz Ahşap, Oyma Seramik Kuşak, Akustik Keçe / Işık Geçirgen Polimer",
      en: "Walnut Wood, Carved Ceramic Band, Acoustic Felt & Diffused Polymer",
    },
    finish: { tr: "Doğal Yağlı Ceviz & Dokulu Petrol Keçe", en: "Oiled Walnut & Textured Petrol Felt" },
    year: "2026",
    accent: "#2F5755",
    primaryImage: "/media/objects/lamp-felt-wood.webp",
    hoverImage: "/media/archive/campfire-lamp.webp",
    gallery: [
      "/media/objects/lamp-felt-wood.webp",
      "/media/archive/campfire-lamp.webp",
    ],
    summary: {
      tr: "Ahşap, seramik ve akustik keçeyi tek silindirik gövdede buluşturan ışık tasarımı ve ikonik Kamp Ateşi lambası.",
      en: "Material dialogues pairing turned walnut, carved ceramic, and acoustic felt alongside the Campfire ambient lamp.",
    },
    details: {
      tr: "Malzeme sınırlarını zorlayan melez üretim denemeleri: üst gövdede sıcak ceviz torna, merkezde rölyefli seramik bilezik ve alt gövdede petrol yeşili akustik keçe kaplama.",
      en: "Hybrid studio explorations combining warm timber, ceramic relief joinery, acoustic textiles, and warm 3D-printed light-diffusing shells.",
    },
    actionType: "dm",
    actionUrl:
      "https://wa.me/905455902506?text=Merhaba%2C%20100KRAFT%20ayd%C4%B1nlatma%20tasar%C4%B1mlar%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
    secondaryActionUrl: "https://store.100kraft.com/kamp-atesi",
    span: "wide",
  },
];

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "dragons-keeper",
    title: { tr: "The Dragon’s Keeper", en: "The Dragon’s Keeper" },
    category: { tr: "Duvar Takı Askısı · 25 cm", en: "Wall Sculpture · 25 cm" },
    price: "₺499",
    image: "/media/archive/dragons-keeper.webp",
    storeUrl:
      "https://store.100kraft.com/the-dragons-keeper-ejderha-taki-askisi-ve-duvar-dekoru",
  },
  {
    id: "flexi-dragons",
    title: { tr: "Flexi Ejderhalar (Çift)", en: "Flexi Dragons (Pair)" },
    category: { tr: "Eklemli Figür · 20 cm", en: "Articulated Figures · 20 cm" },
    price: "₺1.499",
    image: "/media/archive/flexi-dragons.webp",
    storeUrl:
      "https://store.100kraft.com/toothless-light-fury-ikili-sevgili-koleksiyon-paketi-avantajli-set",
  },
  {
    id: "wall-decor",
    title: { tr: "Wall Decor #1 & #2", en: "Wall Decor #1 & #2" },
    category: { tr: "Modüler Duvar Dekoru · 10×28 cm", en: "Modular Wall Panel · 10×28 cm" },
    price: "₺499 – ₺1.499",
    image: "/media/archive/wall-decor-red.webp",
    storeUrl: "https://store.100kraft.com/wall-decor-1-uclu",
  },
  {
    id: "campfire",
    title: { tr: "Kamp Ateşi Lambası", en: "Campfire Lamp" },
    category: { tr: "Ortam Aydınlatması", en: "Ambient Lighting" },
    price: "₺399",
    image: "/media/archive/campfire-lamp.webp",
    storeUrl: "https://store.100kraft.com/kamp-atesi",
  },
];

export const COLLECTIONS: CollectionCategory[] = [
  {
    id: "tile",
    index: "01",
    title: { tr: "Karo Mobilya", en: "Tile Objects" },
    subtitle: { tr: "100 TILES SERİSİ", en: "100 TILES SERIES" },
    description: {
      tr: "10×10 cm parlak sırlı VitrA seramik karolar, mimari oranlı CNC ahşap gövdeler ve elde çekilmiş derz hatlarıyla kurulan yan sehpa ve orta sehpa serisi.",
      en: "Modular ceramic tile furniture built on a crisp 10 cm grid. Hand-grouted glazed tiles meet cantilevered book pockets and architectural proportions.",
    },
    countLabel: { tr: "Y Koleksiyon · H Koleksiyon · Özel Ölçü", en: "Y Collection · H Collection · Bespoke" },
    leadImage: "/media/objects/y-h-duo.webp",
    thumbImages: ["/media/objects/y-table-main.webp", "/media/objects/h-table-main.webp"],
    swatches: [
      { name: { tr: "Akdeniz Kobalt", en: "Cobalt" }, hex: "#1C3B6E" },
      { name: { tr: "Kumtaşı Vizon", en: "Taupe" }, hex: "#9B846C" },
      { name: { tr: "Antalya Terakota", en: "Terracotta" }, hex: "#B55A49" },
      { name: { tr: "Kemik Derz", en: "Chalk Grout" }, hex: "#EFE9DD" },
    ],
    featuredPieces: [
      { tr: "Y Koleksiyon Yan Sehpa (40×40×50 cm)", en: "Y Collection Side Table (40×40×50 cm)" },
      { tr: "H Koleksiyon Orta Sehpa (80×80×40 cm)", en: "H Collection Coffee Table (80×80×40 cm)" },
      { tr: "Kendin Tasarla 3D Karo Stüdyosu", en: "Custom 3D Tile Configurator" },
    ],
    ctaLabel: { tr: "3D Tasarım Stüdyosunu Aç", en: "Launch 3D Tile Designer" },
    ctaUrl: "https://www.100kraft.com/kendin-yap",
    ctaExternal: true,
  },
  {
    id: "concrete",
    index: "02",
    title: { tr: "Beton & Duvar", en: "Concrete" },
    subtitle: { tr: "KENET · KUTUP · KIRAT", en: "ARCHITECTURAL CASTING" },
    description: {
      tr: "Kendi kalıphane tezgâhımızda üretilen silikon kalıplara dökülen yüksek yoğunluklu mimari beton paneller ve modüler geometrik duvar rölyefleri.",
      en: "Geometric concrete wall tiles and modular framed triptychs poured from custom studio-cast silicone tooling with raw mineral texture.",
    },
    countLabel: { tr: "Kenet · Kutup · Kırat · Wall Decor", en: "Kenet · Kutup · Kırat · Wall Decor" },
    leadImage: "/media/objects/concrete-triptych.webp",
    thumbImages: ["/media/objects/concrete-kirat.webp", "/media/process/04-silicone-mold.webp"],
    swatches: [
      { name: { tr: "Ham Çimento", en: "Raw Cement" }, hex: "#D5D2CC" },
      { name: { tr: "Bazalt Gri", en: "Basalt" }, hex: "#52514E" },
      { name: { tr: "Oksit Kızıl", en: "Oxide Red" }, hex: "#A8423B" },
      { name: { tr: "Toros Yeşili", en: "Sage Cast" }, hex: "#6B7C60" },
    ],
    featuredPieces: [
      { tr: "Kenet · Kutup · Kırat Beton Üçlü", en: "Kenet · Kutup · Kırat Triptych" },
      { tr: "Wall Decor #1 & #2 Çerçeveli Seri", en: "Wall Decor #1 & #2 Framed Series" },
      { tr: "Mimari Yüzey & Özel Kalıp Döküm", en: "Bespoke Wall Surfaces" },
    ],
    ctaLabel: { tr: "Mağazada İncele", en: "Explore in Store" },
    ctaUrl: "https://store.100kraft.com/wall-decor-1-uclu",
    ctaExternal: true,
  },
  {
    id: "collectibles",
    index: "03",
    title: { tr: "Koleksiyon & Heykel", en: "Collectibles" },
    subtitle: { tr: "SINIRLI SERİ HEYKELLER", en: "LIMITED SCULPTURAL EDITIONS" },
    description: {
      tr: "Yüksek detaylı baskı sonrası el zımparası ve katmanlı metalik patinayla kimlik kazanan duvar büstleri, taht objeleri ve karakter heykelleri.",
      en: "Tactile collectible sculptures, hand-patinated wall busts, and gothic display pieces crafted with multi-stage finishing.",
    },
    countLabel: { tr: "Dr. Doom Tahtı · The King · Gökbörü · Ejderha", en: "Throne · The King · Wolf · Dragons" },
    leadImage: "/media/objects/dr-doom-throne.webp",
    thumbImages: ["/media/objects/gokboru-wolf.webp", "/media/objects/the-king-lion.webp"],
    swatches: [
      { name: { tr: "Eskitme Bronz", en: "Aged Bronze" }, hex: "#8C6F47" },
      { name: { tr: "Kurşuni Demir", en: "Gunmetal" }, hex: "#3B3E42" },
      { name: { tr: "Antik Altın", en: "Antique Gold" }, hex: "#A88D56" },
      { name: { tr: "Bordo Cila", en: "Oxblood Gloss" }, hex: "#7A1624" },
    ],
    featuredPieces: [
      { tr: "Dr. Doom’s Throne (Sergileme Tahtı)", en: "Dr. Doom’s Throne" },
      { tr: "Gökbörü (24 cm) & The King Aslan (24 cm)", en: "Gökbörü Wolf & The King Lion" },
      { tr: "The Dragon’s Keeper & Kitty from Hell", en: "The Dragon’s Keeper & Kitty from Hell" },
    ],
    ctaLabel: { tr: "Koleksiyon Mağazası", en: "View Collectibles" },
    ctaUrl: "https://store.100kraft.com/geometrik-kurt-duvar-heykeli-eskitme-bronz-24-cm",
    ctaExternal: true,
  },
  {
    id: "small",
    index: "04",
    title: { tr: "Küçük Objeler", en: "Small Objects" },
    subtitle: { tr: "FLECK & PARAMETRİK SERİ", en: "FLECK & PARAMETRIC TRAYS" },
    description: {
      tr: "Tek tek elde dökülen ebru efektli beton takı tepsileri, parametrik bölmeli düzenleyiciler ve günlük masanızı toplayan dokunsal nesneler.",
      en: "Sculptural everyday vessels and dual-pigment marbled concrete jewelry trays shaped via generative CAD topology.",
    },
    countLabel: { tr: "Fleck Koleksiyon · Parametrik Tepsi · NFC Etiket", en: "Fleck · Parametric Tray · NFC" },
    leadImage: "/media/objects/fleck-raw.webp",
    thumbImages: ["/media/objects/fleck-sage-crop.webp", "/media/objects/fleck-styled.webp"],
    swatches: [
      { name: { tr: "Ham Taş", en: "Raw Stone" }, hex: "#9E9B95" },
      { name: { tr: "Adaçayı Ebru", en: "Sage Marbled" }, hex: "#8B9C88" },
      { name: { tr: "Gül Kil", en: "Rose Clay" }, hex: "#B57379" },
      { name: { tr: "Alçı Beyazı", en: "Plaster Bone" }, hex: "#EDE8DE" },
    ],
    featuredPieces: [
      { tr: "FLECK Ebru Takı Tepsisi (Gül & Adaçayı)", en: "FLECK Marbled Jewelry Tray" },
      { tr: "Ham Beton 4 Bölmeli Tepsi", en: "Raw Concrete 4-Pocket Tray" },
      { tr: "Generated, Not Modeled Parametrik Seri", en: "Parametric System Trays" },
    ],
    ctaLabel: { tr: "WhatsApp ile Bilgi Al", en: "Inquire on WhatsApp" },
    ctaUrl: "https://wa.me/905455902506?text=Merhaba%2C%20FLECK%20koleksiyonu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
    ctaExternal: true,
  },
  {
    id: "lighting",
    index: "05",
    title: { tr: "Aydınlatma", en: "Lighting" },
    subtitle: { tr: "MELEZ MALZEME & IŞIK", en: "HYBRID FORM & DIFFUSION" },
    description: {
      tr: "Doğal ahşap, oyma seramik ve akustik keçenin ışıkla kurduğu diyalogdan doğan masa lambaları ve sıcak ortam aydınlatmaları.",
      en: "Tabletop lamps pairing walnut wood, carved ceramic bands, acoustic felt, and light-diffusing biopolymer shells.",
    },
    countLabel: { tr: "Konsept Keçe Lamba · TileLamp · Kamp Ateşi", en: "Felt-Wood Lamp · Campfire Lamp" },
    leadImage: "/media/objects/lamp-felt-wood.webp",
    thumbImages: ["/media/archive/campfire-lamp.webp", "/media/objects/y-table-living.webp"],
    swatches: [
      { name: { tr: "Ceviz Ahşap", en: "Walnut" }, hex: "#4D3728" },
      { name: { tr: "Petrol Keçe", en: "Petrol Felt" }, hex: "#2F5755" },
      { name: { tr: "Kor Amber", en: "Ember Glow" }, hex: "#D97E32" },
      { name: { tr: "Seramik Kum", en: "Ceramic Sand" }, hex: "#B7A68F" },
    ],
    featuredPieces: [
      { tr: "Ahşap, Seramik & Akustik Keçe Lamba", en: "Walnut, Ceramic & Acoustic Felt Lamp" },
      { tr: "Kamp Ateşi Dekoratif Aydınlatma", en: "Campfire Ambient Lamp" },
      { tr: "Özel Mimari Aydınlatma Prototipleri", en: "Custom Lighting Commissions" },
    ],
    ctaLabel: { tr: "Mağazada İncele", en: "View Lighting" },
    ctaUrl: "https://store.100kraft.com/aydinlatma",
    ctaExternal: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: { tr: "Konsept & Eskiz", en: "Concept & Sketching" },
    subtitle: { tr: "ORAN VE BOŞLUK KURGUSU", en: "PROPORTION & VOIDS" },
    description: {
      tr: "Her nesne kâğıt üzerindeki patlatılmış montaj eskizleriyle başlar. Y ve H sehpaların ağırlık taşıyan çekirdeği ile kitap nişleri ilk çizgide çözülür.",
      en: "Every object begins in the studio sketchbook—resolving load-bearing MDF cores, tile rhythms, and negative storage pockets on paper first.",
    },
    materials: { tr: "Eskiz · Modül Izgarası · Ölçülendirme", en: "Sketchbook · Module Grid · Ergonomics" },
    image: "/media/process/01-sketch-mdf.webp",
  },
  {
    step: "02",
    title: { tr: "3D Modelleme & CAD", en: "3D Modeling & Parametric CAD" },
    subtitle: { tr: "RHINO & GRASSHOPPER", en: "RHINO & GRASSHOPPER" },
    description: {
      tr: "Parametrik sistemler ve milimetrik 3D modeller ile karoların derz payları, ahşap birleşim toleransları ve kalıp ayırma açıları dijital ortamda doğrulanır.",
      en: "Precision Rhino CAD and Grasshopper scripts calculate exact 3.5 mm grout joints, tile bevel tolerances, and draft angles for molds.",
    },
    materials: { tr: "Rhino 3D · Grasshopper · STL / STEP", en: "Rhino 3D · Grasshopper · Tolerance CAD" },
    image: "/media/process/02-cad-rhino.webp",
  },
  {
    step: "03",
    title: { tr: "3D Baskı & Ana Model", en: "3D Printing & Master Models" },
    subtitle: { tr: "YÜKSEK ÇÖZÜNÜRLÜKLÜ ÜRETİM", en: "ADDITIVE MASTERING" },
    description: {
      tr: "Heykeller, gövde parçaları ve silikon kalıp alacağımız ana pozitif modeller (master) atölyemizdeki endüstriyel yazıcılarda basılır.",
      en: "Collectible sculptures and master positives for silicone tooling are printed in-house across our multi-material print farm.",
    },
    materials: { tr: "PLA · PETG · Mühendislik Reçineleri", en: "Biopolymer PLA · PETG · Master Resins" },
    image: "/media/process/03-printing-king.webp",
    reel: "/media/reels/the-king-print.mp4",
  },
  {
    step: "04",
    title: { tr: "Silikon Kalıp Üretimi", en: "Silicone Mold Tooling" },
    subtitle: { tr: "ATÖLYE KALIPHANESİ", en: "STUDIO TOOLING" },
    description: {
      tr: "Zımparalanmış ana modellerden çift bileşenli esnek silikon kalıplar alınır. Kenet, Kutup, Kırat ve Fleck serilerinin her dökümü bu kalıplardan çıkar.",
      en: "Sanded master models are encased in tear-resistant two-part translucent silicone molds capable of capturing microscopic mineral detail.",
    },
    materials: { tr: "RTV-2 Silikon · Vakumlama · Master Kalıp", en: "RTV-2 Silicone · Degassing · Tooling" },
    image: "/media/process/04-silicone-mold.webp",
    reel: "/media/reels/concrete-process.mp4",
  },
  {
    step: "05",
    title: { tr: "Beton & Reçine Döküm", en: "Concrete & Resin Casting" },
    subtitle: { tr: "MİNERAL HARÇ & PİGMENT", en: "MINERAL CASTING" },
    description: {
      tr: "Mineral beton harcı, doğal oksit pigmentler ve çift renkli döküm teknikleriyle her kalıptan tekil karakterde parçalar elde edilir.",
      en: "High-strength mineral concrete and natural oxide pigments are poured and vibrated by hand, yielding singular textures on every unmolding.",
    },
    materials: { tr: "Yüksek Dayanımlı Beton · Reçine · Pigment", en: "Mineral Concrete · Pigments · Composite" },
    image: "/media/process/05-concrete-casting.webp",
    reel: "/media/reels/fleck-collection.mp4",
  },
  {
    step: "06",
    title: { tr: "Karo Dizimi, Derz & Bitiş", en: "Tiling, Grouting & Patina" },
    subtitle: { tr: "EL İŞÇİLİĞİ SON DOKUNUŞ", en: "HAND FINISHING" },
    description: {
      tr: "CNC ahşap gövdelere döşenen seramik karolar su terazisiyle hizalanır, elde derz çekilip süngerle parlatılır; heykeller katmanlı patinayla mühürlenir.",
      en: "Ceramic tiles are leveled by hand over structural frames, grouted and sponged clean; sculptures receive multi-layer hand-brushed patina.",
    },
    materials: { tr: "Seramik · Derz · El Zımparası · Patina", en: "Ceramic · Grout · Hand Patina · Sealing" },
    image: "/media/process/06-grouting-finish.webp",
    reel: "/media/reels/y-grouting.mp4",
  },
];

export const CUSTOM_SERVICES: ServiceItem[] = [
  {
    index: "01",
    id: "product-design",
    title: { tr: "Ürün Tasarımı", en: "Product Design" },
    tagline: {
      tr: "Bir fikri, raflara veya mekana çıkabilecek gerçek bir fiziksel ürüne dönüştürürüz.",
      en: "Turning an initial concept into a tactile, production-ready physical object.",
    },
    description: {
      tr: "Konsept araştırması, ergonomi, malzeme seçimi ve üretim maliyet analiziyle markanız veya iç mekan projeniz için özgün ürünler geliştiriyoruz.",
      en: "From concept sketches to ergonomics, material research, and DFM planning, we design distinctive objects built for real production.",
    },
    deliverables: [
      { tr: "Konsept Eskiz & CMF", en: "Concept & CMF Palette" },
      { tr: "Üretim Dostu Mühendislik", en: "Design for Manufacturing" },
      { tr: "İlk Fiziksel Numune", en: "Physical Pre-Production Sample" },
    ],
    leadTime: { tr: "2 – 4 Hafta", en: "2 – 4 Weeks" },
  },
  {
    index: "02",
    id: "3d-modeling",
    title: { tr: "3D Modelleme & CAD", en: "3D Modeling & CAD" },
    tagline: {
      tr: "Eskizden, fotoğraftan ya da kırık bir parçadan üretime hazır 3D geometri.",
      en: "Print- and mold-ready STEP / STL geometry from sketches, photos, or broken parts.",
    },
    description: {
      tr: "Rhino, parametrik Grasshopper ve katı modelleme araçlarıyla hem estetik yüzey formları hem hassas mekanik geçme parçaları modelliyoruz.",
      en: "Organic sculptural surfaces, parametric relief textures, and tolerance-checked mechanical assemblies ready for CNC or additive tooling.",
    },
    deliverables: [
      { tr: "STEP / IGES / STL Dosyaları", en: "STEP / IGES / STL Deliverables" },
      { tr: "Tolerans & Kalıp Analizi", en: "Fit & Draft Analysis" },
      { tr: "Tersine Mühendislik", en: "Reverse Engineering" },
    ],
    leadTime: { tr: "3 – 10 Gün", en: "3 – 10 Days" },
  },
  {
    index: "03",
    id: "3d-printing",
    title: { tr: "3D Baskı (Tekil & Küçük Seri)", en: "3D Printing & Finishing" },
    tagline: {
      tr: "Tek parçadan küçük seriye; basılır, temizlenir, zımparalanır ve elde bitirilir.",
      en: "From single prototypes to 50–200 unit batches, hand-sanded and patinated in-house.",
    },
    description: {
      tr: "Ham baskı iziyle teslim etmiyoruz: talep edildiğinde zımpara, dolgu astarı, mat/metalik boya ve montaj dahil anahtar teslim çıktı veriyoruz.",
      en: "Never raw off the plate when finish matters—we provide post-processing, filler priming, antique patina, and hardware assembly.",
    },
    deliverables: [
      { tr: "PLA, PETG, ABS, TPU, Reçine", en: "PLA, PETG, ABS, TPU, Resin" },
      { tr: "Zımpara & Patina Bitiş", en: "Hand-Sanded & Painted Finish" },
      { tr: "Hızlı Tekrar & Revizyon", en: "Rapid Iteration" },
    ],
    leadTime: { tr: "2 – 7 Gün", en: "2 – 7 Days" },
  },
  {
    index: "04",
    id: "rapid-prototyping",
    title: { tr: "Hızlı Prototipleme", en: "Rapid Prototyping" },
    tagline: {
      tr: "Kalıp yatırımı yapmadan önce elde tutulan, test edilen çalışan modeller.",
      en: "Functional physical iterations held and tested before committing to expensive tooling.",
    },
    description: {
      tr: "Enjeksiyon kalıbı veya seri imalat öncesi montaj boşluklarını, ağırlık dengesini ve dokunsal hissi gerçek malzemelerle doğruluyoruz.",
      en: "Validate ergonomics, balance, snap-fits, and tactile materials rapidly at our Antalya bench before locking hard tooling.",
    },
    deliverables: [
      { tr: "Çoklu İterasyon Testi", en: "Iterative Fit Testing" },
      { tr: "Malzeme Simülasyonu", en: "Multi-Material Mockups" },
      { tr: "Maliyet Optimizasyonu", en: "Unit Cost Reduction" },
    ],
    leadTime: { tr: "1 – 2 Hafta", en: "1 – 2 Weeks" },
  },
  {
    index: "05",
    id: "mold-casting",
    title: { tr: "Kalıp Tasarımı & Döküm", en: "Mold Design & Casting" },
    tagline: {
      tr: "Basılan ana modelden silikon kalıp; beton, alçı ve reçine küçük seri döküm.",
      en: "In-house silicone mold production and small-batch mineral concrete or resin casting.",
    },
    description: {
      tr: "Butik markalar, mimarlar ve hediyelik/dekoratif seriler için kalıplama ve tekrarlı döküm süreçlerini doğrudan atölyemizde yürütüyoruz.",
      en: "Ideal for hospitality objects, custom coasters, signature trays, and concrete wall tiles in runs of 10 to 250 units.",
    },
    deliverables: [
      { tr: "Master Model + RTV Silikon Kalıp", en: "Master + Silicone Tooling" },
      { tr: "Renkli Beton / Reçine Döküm", en: "Pigmented Concrete & Resin" },
      { tr: "Özel Ambalajlama", en: "Custom Kraft Packaging" },
    ],
    leadTime: { tr: "2 – 3 Hafta", en: "2 – 3 Weeks" },
  },
  {
    index: "06",
    id: "manufacturing-consulting",
    title: { tr: "Üretim Danışmanlığı", en: "Manufacturing Consulting" },
    tagline: {
      tr: "Hangi yöntem, hangi malzeme, kaç adet: doğru kararı verilerle birlikte veririz.",
      en: "Process selection, material sourcing, and small-batch scaling strategy.",
    },
    description: {
      tr: "Projeniz için 3D baskı mı, silikon kalıp döküm mü, ahşap CNC mi yoksa plastik enjeksiyon mu daha verimli? Bütçe ve adet hedefinize göre yol haritası çıkarıyoruz.",
      en: "Objective advice bridging studio-scale production and industrial manufacturing—matching your unit target with the right fabrication method.",
    },
    deliverables: [
      { tr: "Yöntem & Maliyet Karşılaştırması", en: "Process & Cost Matrix" },
      { tr: "Birim Maliyet Analizi", en: "Unit Economics Breakdown" },
      { tr: "Tedarikçi & Atölye Köprüsü", en: "Production Handoff" },
    ],
    leadTime: { tr: "48 Saat Ön Değerlendirme", en: "48h Assessment" },
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "jp-1",
    date: "16 ARA 2026",
    tag: { tr: "100 TILES · YENİ", en: "100 TILES · NEW" },
    caption: {
      tr: "H Koleksiyon Orta Sehpa — 80×80×40 cm parlak kumtaşı seramik karo ve gizli dergi kanalı.",
      en: "100 Tiles H Collection Coffee Table — 80×80×40 cm glossy stoneware tile monolith.",
    },
    image: "/media/objects/h-table-main.webp",
    reel: "/media/reels/h-showcase.mp4",
    aspect: "portrait",
    url: "https://www.instagram.com/100kraft/",
  },
  {
    id: "jp-2",
    date: "12 ARA 2026",
    tag: { tr: "100 TILES · Y SEHPA", en: "100 TILES · Y-TABLE" },
    caption: {
      tr: "Akdeniz Kobalt Y Koleksiyon Yan Sehpa — güneş ışığında sırlı seramik yüzey oyunları.",
      en: "Cobalt Y Collection Side Table catching morning light through Antalya windows.",
    },
    image: "/media/objects/y-table-living.webp",
    reel: "/media/reels/y-showcase.mp4",
    aspect: "portrait",
    url: "https://www.instagram.com/100kraft/",
  },
  {
    id: "jp-3",
    date: "06 ARA 2026",
    tag: { tr: "KOLEKSİYON", en: "COLLECTIBLE" },
    caption: {
      tr: "Dr. Doom’s Throne — ince katman baskı üzerine el fırçası gümüş patina bitiş.",
      en: "Dr. Doom’s Throne — multi-stage sanding & hand-brushed silver patina.",
    },
    image: "/media/objects/dr-doom-throne.webp",
    reel: "/media/reels/dr-doom.mp4",
    aspect: "portrait",
    url: "https://www.instagram.com/100kraft/",
  },
  {
    id: "jp-4",
    date: "04 ARA 2026",
    tag: { tr: "ATÖLYE ANLARI", en: "ATELIER" },
    caption: {
      tr: "Bir karo sehpanın doğuşu: derz dolgu ve süngerle temizlik mesaisi.",
      en: "Hand-grouting and sponging the cobalt Y-Table at the Antalya workbench.",
    },
    image: "/media/process/06-grouting-finish.webp",
    reel: "/media/reels/y-grouting.mp4",
    aspect: "portrait",
    url: "https://www.instagram.com/100kraft/",
  },
  {
    id: "jp-5",
    date: "19 KAS 2026",
    tag: { tr: "FLECK SERİSİ", en: "FLECK SERIES" },
    caption: {
      tr: "FLECK Koleksiyonu — gül kurusu, adaçayı ve ham beton döküm takı tepsileri.",
      en: "FLECK marbled concrete trays poured in small batches from silicone molds.",
    },
    image: "/media/objects/fleck-raw.webp",
    reel: "/media/reels/fleck-collection.mp4",
    aspect: "landscape",
    url: "https://www.instagram.com/100kraft/",
  },
  {
    id: "jp-6",
    date: "16 EKİ 2026",
    tag: { tr: "BETON DUVAR", en: "CONCRETE WALL" },
    caption: {
      tr: "KENET · KUTUP · KIRAT — betonun ham gücü, geometrinin keskin ışığıyla buluştu.",
      en: "KENET · KUTUP · KIRAT framed cast concrete triptych with 100KRAFT stamp.",
    },
    image: "/media/objects/concrete-triptych.webp",
    reel: "/media/reels/concrete-wall.mp4",
    aspect: "landscape",
    url: "https://www.instagram.com/100kraft/",
  },
  {
    id: "jp-7",
    date: "28 EKİ 2026",
    tag: { tr: "HEYKEL", en: "SCULPTURE" },
    caption: {
      tr: "GÖKBÖRÜ — bozkırın ruhunu taşıyan geometrik kurt heykeli, eskitme bronz patina.",
      en: "GÖKBÖRÜ — runic geometric wolf sculpture with antique bronze finish.",
    },
    image: "/media/objects/gokboru-wolf.webp",
    aspect: "portrait",
    url: "https://www.instagram.com/100kraft/",
  },
  {
    id: "jp-8",
    date: "16 TEM 2026",
    tag: { tr: "AYDINLATMA", en: "LIGHTING" },
    caption: {
      tr: "Konseptten üretime: ceviz ahşap, oyma seramik ve akustik keçenin ışıkla buluşması.",
      en: "From concept to production: walnut wood, carved ceramic, and acoustic felt.",
    },
    image: "/media/objects/lamp-felt-wood.webp",
    aspect: "square",
    url: "https://www.instagram.com/100kraft/",
  },
];

export function t(item: BilingualText, locale: Locale): string {
  return item[locale];
}
