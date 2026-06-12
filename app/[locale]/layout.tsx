import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { dirFor, getContent, isLocale, locales } from "@/lib/locale";
import { siteConfig } from "@/content/site";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import "../globals.css";

/*
 * Fonts — self-hosted & optimised by next/font (zero layout shift).
 * IBM Plex Sans Arabic carries the Arabic site; Manrope carries English.
 * Each is also the other's fallback so mixed text always looks right.
 */
const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const latinFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

/** Tints the mobile browser UI (address bar) to match the linen background. */
export const viewport: Viewport = {
  themeColor: "#f3eee6",
};

/** Pre-render the Arabic and English versions at build time. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Only /ar and /en exist — anything else is a 404. */
export const dynamicParams = false;

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Pick<LayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: t.seo.title,
    description: t.seo.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ar: "/ar", en: "/en" },
    },
    openGraph: {
      title: t.seo.title,
      description: t.seo.description,
      siteName: t.seo.siteName,
      url: `/${locale}`,
      type: "website",
      locale: locale === "ar" ? "ar_AE" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.title,
      description: t.seo.description,
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);

  return (
    <html lang={locale} dir={dirFor(locale)}>
      <head>
        {/* Runs before paint: marks JS available for scroll-reveals; and —
            only while the theme picker is enabled — restores the saved
            theme so there's no flash of the default. With the picker off,
            everyone gets the default theme (Clay & Linen). */}
        <script
          dangerouslySetInnerHTML={{
            __html: siteConfig.showThemePicker
              ? "(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t)d.setAttribute('data-theme',t);}catch(e){}})()"
              : "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body
        className={`${arabicFont.variable} ${latinFont.variable} bg-ink-950 text-sand-100`}
      >
        {children}
        {siteConfig.showThemePicker ? (
          <ThemeSwitcher locale={locale} labels={t.themePicker} />
        ) : null}
      </body>
    </html>
  );
}
