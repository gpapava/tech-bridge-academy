import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LegalSections, type LegalSection } from "@/components/legal/LegalText";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal.privacy");
  return { title: t("meta") };
}

export default async function PrivacyPage() {
  const t = await getTranslations("legal.privacy");
  const sections = t.raw("sections") as LegalSection[];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="card p-8 lg:p-12">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{t("title")}</h1>
            <p className="text-sm text-slate-400 mb-10">{t("updated")}</p>

            <div className="prose prose-slate max-w-none">
              <LegalSections sections={sections} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
