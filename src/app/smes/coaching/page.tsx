import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Users, CheckCircle } from "lucide-react";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("smesArea.coaching");
  return { title: t("meta") };
}

const features = [0, 1, 2, 3, 4] as const;

export default async function CoachingPage() {
  const t = await getTranslations("smesArea.coaching");
  const session = await getSession();
  if (!session) redirect("/auth/login?callbackUrl=/smes/coaching");

  return (
    <>
      <Navbar />
      <main>
        <div className="bg-gradient-to-br from-amber-900 to-orange-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-amber-200 mb-6">
                <Users className="h-4 w-4" />
                {t("badge")}
              </div>
              <h1 className="text-3xl font-bold text-white mb-3">{t("title")}</h1>
              <p className="text-amber-100 leading-relaxed">
                {t("intro")}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* What you get */}
          <div className="card p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100">
            <h2 className="text-lg font-bold text-slate-900 mb-5">{t("included")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700">{t(`features.${f}`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
