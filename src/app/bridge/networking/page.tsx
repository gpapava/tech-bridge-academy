import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { NetworkingBoard } from "@/components/networking/NetworkingBoard";
import { Megaphone } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bridge.networking");
  return { title: t("meta") };
}
import { useTranslations } from "next-intl";

export default function NetworkingPage() {
  const t = useTranslations("bridge.networking");
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-gradient-to-br from-brand-900 to-brand-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-brand-200 mb-6">
                <Megaphone className="h-4 w-4" />
                {t("badge")}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {t("title")}
              </h1>
              <p className="text-brand-200 text-lg leading-relaxed">
                {t("intro")}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <NetworkingBoard />
        </div>
      </main>
      <Footer />
    </>
  );
}
