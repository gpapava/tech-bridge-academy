import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapLoader } from "@/components/map/MapLoader";
import { MapPin } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bridge.map");
  return { title: t("meta") };
}
import { useTranslations } from "next-intl";

export default function StakeholderMapPage() {
  const t = useTranslations("bridge.map");
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="bg-gradient-to-br from-target-bridge to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-target-general mb-6">
                <MapPin className="h-4 w-4" />
                {t("badge")}
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">{t("title")}</h1>
              <p className="text-target-general text-xl leading-relaxed">
                {t("intro")}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <MapLoader />
        </div>
      </main>
      <Footer />
    </>
  );
}
