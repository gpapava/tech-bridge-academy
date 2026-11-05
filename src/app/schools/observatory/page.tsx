import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { BarChart3, Globe, TrendingUp, BookOpen, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("schoolsArea.observatory");
  return { title: t("meta") };
}

const observatoryItems = [
  { icon: BookOpen, items: [{ n: 0, country: "Italy", year: "2024" }, { n: 1, country: "Italy", year: "2024" }] },
  { icon: Globe, items: [{ n: 2, country: "Germany", year: "2024" }, { n: 3, country: "Switzerland", year: "2023" }] },
  { icon: TrendingUp, items: [{ n: 4, country: "EU", year: "2024" }, { n: 5, country: "EU", year: "2024" }] },
];

const pillars = [
  { icon: Globe, n: 0 },
  { icon: TrendingUp, n: 1 },
  { icon: BookOpen, n: 2 },
];

export default async function ObservatoryPage() {
  const t = await getTranslations("schoolsArea.observatory");
  const session = await getSession();
  if (!session || (session.user.role !== "SCHOOL" && session.user.role !== "ADMIN")) {
    redirect("/dashboard");
  }

  return (
    <>
      <Navbar />
      <main>
        <div className="bg-gradient-to-br from-blue-900 to-indigo-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-blue-200 mb-6">
                <BarChart3 className="h-4 w-4" />
                {t("badge")}
              </div>
              <h1 className="text-3xl font-bold text-white mb-3">{t("title")}</h1>
              <p className="text-blue-100 leading-relaxed">
                {t("intro")}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* What is the Observatory */}
          <div className="card p-8 mb-12 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map(({ icon: Icon, n }) => (
                <div key={n} className="text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 mx-auto mb-3">
                    <Icon className="h-6 w-6 text-blue-700" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{t(`pillars.${n}.title`)}</h3>
                  <p className="text-sm text-slate-500">{t(`pillars.${n}.desc`)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-12">
            {observatoryItems.map(({ icon: Icon, items }, ci) => (
              <section key={ci}>
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  {t(`cats.${ci}`)}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {items.map((item) => (
                    <div key={item.n} className="card p-6">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="slate">{t(`countries.${item.country}`)}</Badge>
                        <span className="text-xs text-slate-400">{item.year}</span>
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-3 leading-snug">{t(`items.${item.n}.title`)}</h3>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {[0, 1, 2].map((j) => <Badge key={j} variant="blue" className="text-xs">{t(`items.${item.n}.tags.${j}`)}</Badge>)}
                      </div>
                      <button className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-800">
                        {t("readMore")} <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Periodic Reports CTA */}
          <div className="mt-16 rounded-2xl bg-brand-900 p-8 text-center">
            <BarChart3 className="h-10 w-10 text-brand-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">{t("reportsTitle")}</h2>
            <p className="text-brand-300 text-sm max-w-lg mx-auto leading-relaxed mb-6">
              {t("reportsText")}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
