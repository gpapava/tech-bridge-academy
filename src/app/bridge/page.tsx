import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Search, BookOpen, Play, GitMerge, GraduationCap, ArrowRight, Megaphone, MapPin } from "lucide-react";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bridge.index");
  return { title: t("meta") };
}


const bridgeAreas = [
  {
    key: "directory",
    icon: Search,
    href: "/bridge/profiles",
    color: "brand",
    badge: "public" as const,
  },
  {
    key: "repository",
    icon: BookOpen,
    href: "/bridge/repository",
    color: "accent",
    badge: "public" as const,
  },
  {
    key: "career",
    icon: Play,
    href: "/bridge/career-guidance",
    color: "teal",
    badge: "public" as const,
  },
  {
    key: "coDesign",
    icon: GitMerge,
    href: "/bridge/co-design",
    color: "purple",
    badge: "members" as const,
  },
  {
    key: "eduCollab",
    icon: GraduationCap,
    href: "/bridge/educational-collaboration",
    color: "blue",
    badge: "members" as const,
  },
  {
    key: "networking",
    icon: Megaphone,
    href: "/bridge/networking",
    color: "smes",
    badge: "public" as const,
  },
  {
    key: "map",
    icon: MapPin,
    href: "/bridge/map",
    color: "brand",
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
  return (
    <>
      <Navbar />
      <main>
        <div className="bg-gradient-to-br from-target-bridge to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-target-general mb-6">
                <GitMerge className="h-4 w-4" />
                {t("badge")}
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">{t("title")}</h1>
              <p className="text-target-general text-xl leading-relaxed">
                {t("intro")}
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {bridgeGroups.map(({ key: group, areas, cols }) => (
            <section key={group} className="mb-14 last:mb-0">
              <h2 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-3">{t(group)}</h2>
              <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-6", cols)}>
                {areas.map((id) => bridgeAreas.find((area) => area.key === id)!).map(({ key, icon: Icon, href, badge }) => (
                  <Link key={key} href={href} className="card-hover block p-6 group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-target-bridge/10">
                        <Icon className="h-6 w-6 text-target-bridge" />
                      </div>
                      <span className={`text-xs font-medium rounded-full px-2.5 py-1 ${badge === "public" ? "bg-emerald-100 text-emerald-700" : "bg-target-bridge/10 text-target-bridge"}`}>
                        {t(badge)}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2 group-hover:text-target-bridge transition-colors">{t(`areas.${key}.title`)}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{t(`areas.${key}.desc`)}</p>
                    <div className="flex items-center gap-1 text-sm font-medium text-target-bridge">
                      {t("explore")} <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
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
