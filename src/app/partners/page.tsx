import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata() {
  const t = await getTranslations("partnersPage");
  return { title: t("metaTitle") };
}

const partners = [
  { key: "ecole", country: "it", name: "ECOLE" },
  { key: "zanardelli", country: "it", name: "CFP Zanardelli" },
  { key: "aketh", country: "gr", name: "AKETH" },
  { key: "evbb", country: "de", name: "EVBB" },
  { key: "newport", country: "sk", name: "Newport Group" },
  { key: "imh", country: "es", name: "IMH Campus" },
];

export default function PartnersPage() {
  const t = useTranslations("partnersPage");

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-gradient-to-br from-brand-900 to-brand-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t("title")}</h1>
              <p className="text-brand-200 text-lg leading-relaxed">
                {t("intro")}
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {["it", "gr", "sk", "de", "es"].map((c) => (
                  <div key={c} className="rounded-full bg-white/10 px-3 py-1.5 text-sm text-brand-200">{t(`countries.${c}`)}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner) => (
              <div key={partner.name} className="card p-6">
                <span className="text-sm text-slate-400">{t(`countries.${partner.country}`)}</span>
                <h3 className="font-bold text-slate-900 mt-0.5">{partner.name}</h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">{t(`descriptions.${partner.key}`)}</p>
              </div>
            ))}
          </div>

          {/* EU Funding */}
          <div className="mt-16 rounded-2xl bg-brand-950 p-8 text-center">
            <div className="text-4xl mb-4">🇪🇺</div>
            <h2 className="text-xl font-bold text-white mb-3">{t("fundedTitle")}</h2>
            <p className="text-brand-300 text-sm max-w-2xl mx-auto leading-relaxed">
              {t("fundedText")}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
