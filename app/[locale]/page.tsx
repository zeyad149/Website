import { notFound } from "next/navigation";
import { getContent, isLocale } from "@/lib/locale";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Approach from "@/components/Approach";
import Credibility from "@/components/Credibility";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import SpineRail from "@/components/spine/SpineRail";

type PageProps = {
  params: Promise<{ locale: string }>;
};

/**
 * The whole site is one polished landing page, assembled section by
 * section. All text comes from content/ar.ts and content/en.ts.
 */
export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getContent(locale);

  return (
    <>
      <Header locale={locale} t={t} />
      <main id="main">
        <Hero t={t} />
        <Problem t={t} />
        <Approach t={t} />
        <Credibility t={t} />
        <Story t={t} />
        <Testimonials t={t} />
        <Booking t={t} />
        <FAQ t={t} />
        <FinalCTA t={t} />
      </main>
      <Footer locale={locale} t={t} />
      {/* The persistent spine progress rail (after the content in DOM order
          so keyboard users reach the page before its jump links). */}
      <SpineRail label={t.spine.railLabel} nodes={t.spine.nodes} />
    </>
  );
}
