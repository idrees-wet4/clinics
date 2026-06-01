import type { Metadata } from "next";
import "./globals.css";
import { clinicInfo } from "@/data/clinic";

const baseUrl = "https://www.smiledentalclinic.jo";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "عيادة سما للاسنان | أفضل عيادة اسنان في عمان - Smile Dental Clinic",
    template: "%s | عيادة سما للاسنان",
  },
  description:
    "عيادة سما للاسنان في عمان - الأردن. زراعة أسنان، تقويم، تبييض، تجميل الأسنان بأحدث التقنيات وأيدي نخبة من الاستشاريين. استشارة مجانية.",
  keywords: [
    "عيادة أسنان",
    "زراعة أسنان عمان",
    "تقويم أسنان",
    "تبييض أسنان",
    "طبيب أسنان",
    "عيادة سما",
    "طب أسنان تجميل",
    "علاج أسنان الأردن",
    "ابتسامة هوليود",
    "Invisalign الأردن",
    "أفضل عيادة أسنان",
    "زراعة الأسنان في عمان",
    "تقويم الأسنان في عمان",
    "تبييض الأسنان في الأردن",
    "دكتور أسنان عمان",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "عيادة سما للاسنان - أفضل عيادة اسنان في عمان",
    description:
      "خدمات طب وتجميل الأسنان بأحدث التقنيات. زراعة، تقويم، تبييض، تجميل مع نخبة من الاستشاريين.",
    type: "website",
    locale: "ar_AR",
    siteName: "عيادة سما للاسنان",
    url: baseUrl,
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "عيادة سما للاسنان",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "عيادة سما للاسنان",
    description:
      "أفضل عيادة اسنان في عمان - زراعة، تقويم، تبييض، تجميل الأسنان",
    images: ["/og-image.webp"],
  },
  alternates: {
    canonical: baseUrl,
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cleanPhone = clinicInfo.phoneFormatted.replace(/\s+/g, "");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${baseUrl}/#clinic`,
        name: clinicInfo.name,
        description: "عيادة متخصصة في طب وتجميل الأسنان في عمان - الأردن. تأسست عام 2008.",
        url: baseUrl,
        telephone: cleanPhone,
        email: clinicInfo.email,
        image: `${baseUrl}/og-image.webp`,
        address: {
          "@type": "PostalAddress",
          streetAddress: clinicInfo.address,
          addressLocality: "عمان",
          addressRegion: "عمان",
          addressCountry: "JO",
          postalCode: "11190",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 31.973222,
          longitude: 35.868301,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
            opens: "09:00",
            closes: "20:00",
          },
        ],
        areaServed: ["JO", "PS"],
        priceRange: "$$",
        foundingDate: "2008",
        numberOfEmployees: { "@type": "QuantitativeValue", minValue: 12, maxValue: 25 },
        knowsAbout: [
          "زراعة الأسنان",
          "تقويم الأسنان",
          "تبييض الأسنان",
          "ابتسامة هوليود",
          "علاج العصب",
          "أسنان الأطفال",
        ],
      },
      {
        "@type": "Dentist",
        "@id": `${baseUrl}/#dentist`,
        name: clinicInfo.name,
        url: baseUrl,
        image: `${baseUrl}/og-image.webp`,
        telephone: cleanPhone,
        email: clinicInfo.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: clinicInfo.addressShort,
          addressLocality: "عمان",
          addressCountry: "JO",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "127",
          bestRating: "5",
          worstRating: "1",
        },
        review: [
          {
            "@type": "Review",
            author: { "@type": "Person", name: "سارة العمري" },
            reviewRating: { "@type": "Rating", ratingValue: "5" },
            reviewBody: "حرفياً غيرت حياتي! الفريق كان رائعاً والنتيجة أجمل مما توقعت.",
          },
          {
            "@type": "Review",
            author: { "@type": "Person", name: "خالد الشبول" },
            reviewRating: { "@type": "Rating", ratingValue: "5" },
            reviewBody: "الدكتور أحمد العبادي محترف جداً والعملية كانت سهلة.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "كم سعر زراعة الأسنان في الأردن؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "تختلف أسعار زراعة الأسنان حسب نوع الغرسة. في عيادة سما تبدأ من 350 ديناراً أردنياً للغرسة الواحدة مع ضمان 10 سنوات.",
            },
          },
          {
            "@type": "Question",
            name: "هل تبييض الأسنان مؤلم؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "تبييض الأسنان في عيادة سما غير مؤلم تماماً. قد تشعر بحساسية بسيطة تزول تلقائياً خلال 24 ساعة.",
            },
          },
          {
            "@type": "Question",
            name: "كم مدة تقويم الأسنان؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "مدة التقويم تتراوح بين 12 إلى 24 شهراً حسب حالة الأسنان ودرجة الاعوجاج.",
            },
          },
          {
            "@type": "Question",
            name: "ما الفرق بين التقويم الشفاف والتقليدي؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "التقويم الشفاف غير مرئي تقريباً وقابل للإزالة، بينما التقويم التقليدي ثابت. التقويم الشفاف مناسب للحالات المتوسطة والتقليدي أقوى للحالات المعقدة.",
            },
          },
          {
            "@type": "Question",
            name: "هل تقبلون التأمين الصحي؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "نعم، نتعامل مع معظم شركات التأمين الصحي في الأردن. فريقنا يساعدك في إجراءات المطالبة التأمينية.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="icon" href="/icon.png" type="image/png" sizes="32x32" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-cairo antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}

