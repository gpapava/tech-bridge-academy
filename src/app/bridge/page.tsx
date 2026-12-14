import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Search, BookOpen, Play, GitMerge, GraduationCap, ArrowRight, Megaphone, MapPin } from "lucide-react";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";
import { BridgeHeroArt } from "@/components/bridge/BridgeHeroArt";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bridge.index");
  return { title: t("meta") };
}


const bridgeAreas = [
  {
    key: "directory",
    icon: Search,
    href: "/bridge/profiles",
    art: "from-sky-500 to-blue-700",
    badge: "public" as const,
  },
  {
    key: "repository",
    icon: BookOpen,
    href: "/bridge/repository",
    art: "from-indigo-500 to-violet-700",
    badge: "public" as const,
  },
  {
    key: "career",
    icon: Play,
    href: "/bridge/career-guidance",
    art: "from-rose-500 to-pink-700",
    badge: "public" as const,
  },
  {
    key: "coDesign",
    icon: GitMerge,
    href: "/bridge/co-design",
    art: "from-purple-500 to-fuchsia-700",
    badge: "members" as const,
  },
  {
    key: "eduCollab",
    icon: GraduationCap,
    href: "/bridge/educational-collaboration",
    art: "from-teal-500 to-emerald-700",
    badge: "members" as const,
  },
  {
    key: "networking",
    icon: Megaphone,
    href: "/bridge/networking",
    art: "from-amber-500 to-orange-600",
    badge: "public" as const,
  },
  {
    key: "map",
    icon: MapPin,
    href: "/bridge/map",
    art: "from-cyan-600 to-teal-800",
    badge: "public" as const,
  },
];

// Tools for reaching other organisations are kept apart from reading material.
const bridgeGroups = [
  { key: "groupConnect", areas: ["directory", "networking", "map", "coDesign"], cols: "lg:grid-cols-4" },
  { key: "groupResources", areas: ["repository", "eduCollab", "career"], cols: "lg:grid-cols-3" },
];

export default function BridgePage() {
  const t = useTranslations("bridge.index");
  const tNav = useTranslations("nav");
  return (
    <>
      <Navbar />
      <main>
        <div className="bg-gradient-to-br from-target-bridge to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-target-general mb-6">
                <GitMerge className="h-4 w-4" />
                {t("badge")}
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">{t("title")}</h1>
              <p className="text-target-general text-xl leading-relaxed">
                {t("intro")}
              </p>
            </div>
            <BridgeHeroArt schools={tNav("schools")} companies={tNav("smes")} />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {bridgeGroups.map(({ key: group, areas, cols }) => (
            <section key={group} className="mb-14 last:mb-0">
              <h2 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-3">{t(group)}</h2>
              <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-6", cols)}>
                {areas.map((id) => bridgeAreas.find((area) => area.key === id)!).map(({ key, icon: Icon, href, badge, art }) => (
                  <Link key={key} href={href} className="card-hover block overflow-hidden group">
                    <div className={cn("relative h-28 overflow-hidden bg-gradient-to-br", art)}>
                      <div className="absolute -right-6 -top-10 h-32 w-32 rounded-full bg-white/10" />
                      <div className="absolute -bottom-12 left-1/3 h-24 w-24 rounded-full bg-white/10" />
                      <Icon className="absolute left-6 top-1/2 h-14 w-14 -translate-y-1/2 text-white transition-transform group-hover:scale-110" strokeWidth={1.5} />
                      <Icon className="absolute -bottom-5 -right-3 h-24 w-24 text-white/15" strokeWidth={1} />
                      <span className="absolute right-4 top-4 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                        {t(badge)}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-slate-900 mb-2 group-hover:text-target-bridge transition-colors">{t(`areas.${key}.title`)}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed mb-4">{t(`areas.${key}.desc`)}</p>
                      <div className="flex items-center gap-1 text-sm font-medium text-target-bridge">
                        {t("explore")} <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
