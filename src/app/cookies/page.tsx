import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LegalText } from "@/components/legal/LegalText";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal.cookies");
  return { title: t("meta") };
}

const cookieNames = ["next-auth.session-token", "next-auth.csrf-token", "next-auth.callback-url"];

export default async function CookiesPage() {
  const t = await getTranslations("legal.cookies");
  const cols = t.raw("cols") as string[];
  const rows = t.raw("rows") as { purpose: string; duration: string }[];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="card p-8 lg:p-12">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{t("title")}</h1>
            <p className="text-sm text-slate-400 mb-10">{t("updated")}</p>

            <div className="prose prose-slate max-w-none mb-8">
              <h2>{t("whatTitle")}</h2>
              <p>{t("whatText")}</p>

              <h2>{t("howTitle")}</h2>
              <p><LegalText text={t("howText")} /></p>
            </div>

            <h2 className="text-lg font-semibold text-slate-900 mb-4">{t("tableTitle")}</h2>
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    {cols.map((c) => (
                      <th key={c} className="text-left px-4 py-3 font-semibold text-slate-600">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {cookieNames.map((name, i) => (
                    <tr key={name} className="hover:bg-slate-50/50">
                      <td className="px-4 py-3 font-mono text-xs text-slate-700">{name}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                          {t("essential")}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{rows[i].purpose}</td>
                      <td className="px-4 py-3 text-slate-500 text-xs">{rows[i].duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 p-5 bg-slate-50 rounded-xl border border-slate-100">
              <h3 className="font-semibold text-slate-900 mb-2">{t("manageTitle")}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                <LegalText text={t("manageText")} />
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
