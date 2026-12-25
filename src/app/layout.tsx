import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ftfitnessnagpur.in";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070707",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "FT Fitness Nagpur | Best Unisex, Strength & Calisthenics Gym on Borgaon Road",
    template: "%s | FT Fitness Nagpur",
  },
  description:
    "FT Fitness is a modern unisex strength training, calisthenics, fat loss, and women's fitness gym near Dinshaw Factory Gate 2, Borgaon Road, Nagpur (440013). Book your free trial workout today.",
  keywords: [
    "best gym in Nagpur",
    "FT Fitness Nagpur",
    "gym in Borgaon Road Nagpur",
    "gym near Dinshaw Factory Gate 2",
    "unisex gym Nagpur",
    "calisthenics gym Nagpur",
    "women gym Borgaon Road Nagpur",
    "strength training gym Jafar Nagar",
    "fitness centre Gittikhadan Nagpur",
    "personal training Nagpur",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "FT Fitness Nagpur",
    title: "FT Fitness Nagpur — Stronger. Healthier. You.",
    description:
      "Train at Nagpur's clean dark-monochrome unisex, strength & calisthenics gym near Dinshaw Factory Gate 2, Borgaon Road. Book your free trial.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "FT Fitness Gym Borgaon Road Nagpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FT Fitness Nagpur — Strength & Calisthenics Gym",
    description:
      "Modern unisex gym near Dinshaw Factory Gate 2, Borgaon Road, Nagpur. Book a free trial today.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Drop your favicon.ico into /public/favicon.ico and logo/icon into /public/images/
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/logo.png", type: "image/png" },
    ],
    apple: "/images/logo.png",
  },
};

const gymJsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: "FT Fitness",
  alternateName: "F T Fitness Nagpur",
  description:
    "Modern unisex gym offering strength training, calisthenics, women's fitness, fat loss, and personal coaching on Borgaon Road, Nagpur.",
  url: SITE_URL,
  image:
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
  priceRange: "₹₹",
  foundingDate: "2025",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Dinshaw Factory Gate 2, Borgaon Road",
    addressLocality: "Nagpur",
    addressRegion: "Maharashtra",
    postalCode: "440013",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Nagpur" },
    { "@type": "Place", name: "Borgaon Road, Nagpur" },
    { "@type": "Place", name: "Jafar Nagar, Nagpur" },
    { "@type": "Place", name: "Gittikhadan, Nagpur" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "05:30",
      closes: "11:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "16:30",
      closes: "22:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/ft_fitnessgym01/",
    "https://www.justdial.com/Nagpur/F-T-Fitness-Near-Dinshaw-Factory-Gate-2-Borgoan-Road/0712PX712-X712-250220143056-B9N8_BZDET",
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is FT Fitness located in Nagpur?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FT Fitness is located near Dinshaw Factory Gate 2, Borgaon Road, Nagpur, Maharashtra 440013—easily accessible from Jafar Nagar and Gittikhadan.",
      },
    },
    {
      "@type": "Question",
      name: "Is FT Fitness a unisex gym suitable for beginners and women?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. FT Fitness is a clean, supportive unisex gym welcoming men, women, complete beginners, and experienced lifters with dedicated trainer guidance.",
      },
    },
    {
      "@type": "Question",
      name: "Does FT Fitness offer calisthenics training in Nagpur?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, FT Fitness includes dedicated calisthenics and bodyweight training stations for pull-ups, dips, mobility, and core progressions.",
      },
    },
    {
      "@type": "Question",
      name: "Can I book a free trial workout at FT Fitness?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! You can book a complimentary trial session directly through the form on our website or message us on WhatsApp.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(gymJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="font-[family-name:var(--font-body)] bg-[#070707] text-white selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}