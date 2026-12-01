import type { Metadata } from "next";
import { lang } from "next/root-params";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { getData } from "@/lib/content/data";
import { getCommonCopy } from "@/lib/content/pages";
import { DEFAULT_LOCALE, LANGUAGES, LOCALES, hasLocale, type Locale } from "@/lib/i18n/config";

const SITE_URL = "https://www.dadafuture.com";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

async function currentLocale(): Promise<Locale> {
  const value = await lang();
  return hasLocale(value) ? value : DEFAULT_LOCALE;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const meta = LANGUAGES[locale];
  const site = (await getCommonCopy()).site;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: site.defaultTitle,
      template: site.titleTemplate,
    },
    description: site.defaultDescription,
    keywords: site.keywords,
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      siteName: site.siteName,
      title: site.ogTitle,
      description: site.defaultDescription,
      images: [
        {
          url: "/brand/dual-wheel-model.jpg",
          alt: site.siteName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.ogTitle,
      description: site.defaultDescription,
      images: ["/brand/dual-wheel-model.jpg"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/brand/icon.png", type: "image/png", sizes: "512x512" },
      ],
      apple: "/brand/icon.png",
    },
    alternates: {
      canonical: locale === DEFAULT_LOCALE ? "/" : `/${locale}`,
      languages: {
        "zh-CN": "/",
        "zh-HK": "/zh-HK",
        en: "/en",
        "x-default": "/",
      },
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await currentLocale();
  const meta = LANGUAGES[locale];
  const data = await getData();
  const copy = await getCommonCopy();

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: copy.site.siteName,
    alternateName: "DADAFUTURE",
    url: SITE_URL,
    inLanguage: meta.hreflang,
    publisher: { "@type": "Organization", name: copy.site.siteName, url: SITE_URL },
  };

  const knowsAbout =
    locale === "en"
      ? [
          "factory go-to-market",
          "hit product co-creation",
          "B2B website development",
          "SEO and GEO",
          "cross-border advertising",
          "LinkedIn lead generation",
          "AI marketing workflow",
        ]
      : [
          "工厂出海",
          "爆品共创",
          "外贸独立站建设",
          "SEO / GEO",
          "跨境广告投放",
          "LinkedIn 主动开发",
          "AI 营销工作流",
        ];

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: copy.site.siteName,
    alternateName: "DADAFUTURE",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/icon.png`,
    email: "contact@dadafuture.com",
    slogan: data.BRAND.slogan,
    description: `${data.BRAND.positioning} · ${data.BRAND.mission}. ${data.BRAND.promise}.`,
    telephone: "+86-137-2672-4687",
    sameAs: [SITE_URL],
    founder: data.TEAM[0]
      ? { "@type": "Person", name: data.TEAM[0].name, jobTitle: data.TEAM[0].role }
      : undefined,
    knowsAbout,
    areaServed: ["CN", "US", "EU", "SEA", "HK"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "江夏流铁岗路 12 号，白云区黄石街",
      addressLocality: "广州市",
      addressRegion: "广东省",
      addressCountry: "CN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        name: data.BRAND.contactName,
        telephone: "+86-137-2672-4687",
        email: "contact@dadafuture.com",
        availableLanguage: [meta.hreflang],
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <html lang={meta.htmlLang} className="h-full antialiased">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N4N4HNFN" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EMZSJJ37XR" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-EMZSJJ37XR');`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?8fa1b2a81ec75d4743b7c771ca5a1915";
  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(hm, s);
})();`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <Navbar locale={locale} copy={copy.nav} brand={data.BRAND} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
        <FloatingContact copy={copy.floating} brand={data.BRAND} />
      </body>
    </html>
  );
}
