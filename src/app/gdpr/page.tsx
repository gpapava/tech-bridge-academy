import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield, CheckCircle } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal.gdpr");
  return { title: t("meta") };
}

export default async function GDPRPage() {
  const t = await getTranslations("legal.gdpr");
  const rights = t.raw("rights") as [string, string][];
  const protect = t.raw("protect") as string[];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="card p-8 lg:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
                <Shield className="h-6 w-6 text-brand-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{t("title")}</h1>
                <p className="text-sm text-slate-400">{t("subtitle")}</p>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed mb-8">{t("intro")}</p>

            <h2 className="text-lg font-semibold text-slate-900 mb-4">{t("rightsTitle")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {rights.map(([title, desc]) => (
                <div key={title} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900 text-sm">{title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-brand-50 border border-brand-100 rounded-xl p-6 mb-8">
              <h2 className="font-semibold text-brand-900 mb-3">{t("protectTitle")}</h2>
              <ul className="space-y-2 text-sm text-brand-800">
                {protect.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-brand-500 flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="text-lg font-semibold text-slate-900 mb-4">{t("exerciseTitle")}</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">{t("exerciseText")}</p>
            <a href="mailto:privacy@techbridgeacademy.eu" className="btn-primary inline-flex">
              privacy@techbridgeacademy.eu
            </a>

            <p className="text-xs text-slate-400 mt-6">{t("complaint")}</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
