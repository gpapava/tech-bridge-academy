import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RepositoryBrowser } from "@/components/repository/RepositoryBrowser";
import { prisma } from "@/lib/prisma";
import { ValidationStatus } from "@prisma/client";
import { BookOpen, TrendingUp, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { bestPractices } from "@/data/best-practices";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bridge.repo");
  return { title: t("meta") };
}

export default async function RepositoryPage({ searchParams }: { searchParams: { tab?: string } }) {
  const t = await getTranslations("bridge.repo");
  const tb = await getTranslations("bridge.bestPractices");
  const showMembers = searchParams.tab === "members";
  const [total, agg] = await Promise.all([
    prisma.repositoryInitiative.count({ where: { publishStatus: ValidationStatus.APPROVED } }),
    prisma.repositoryInitiative.aggregate({
      where: { publishStatus: ValidationStatus.APPROVED },
      _sum: { viewCount: true, downloadCount: true },
    }),
  ]);

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-gradient-to-br from-brand-900 to-brand-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-brand-200 mb-6">
                <BookOpen className="h-4 w-4" />
                {t("badge")}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {t("title")}
              </h1>
              <p className="text-brand-200 text-lg leading-relaxed">
                {t("intro")}
              </p>

              {/* Stats cover the members' entries only */}
              {showMembers && (
              <div className="flex flex-wrap gap-6 mt-8">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{total}</p>
                  <p className="text-xs text-brand-400">{t("statCases")}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{(agg._sum.viewCount ?? 0).toLocaleString()}</p>
                  <p className="text-xs text-brand-400">{t("statViews")}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{(agg._sum.downloadCount ?? 0).toLocaleString()}</p>
                  <p className="text-xs text-brand-400">{t("statDownloads")}</p>
                </div>
              </div>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Tabs are links, so each one has its own shareable address */}
          <nav className="flex gap-6 border-b border-slate-200 mb-10">
            {[
              { href: "/bridge/repository", label: t("tabGuides"), active: !showMembers },
              { href: "/bridge/repository?tab=members", label: t("tabMembers"), active: showMembers },
            ].map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                scroll={false}
                aria-current={tab.active ? "page" : undefined}
                className={cn(
                  "-mb-px border-b-2 px-1 pb-3 text-sm font-semibold transition-colors",
                  tab.active ? "border-brand-700 text-brand-800" : "border-transparent text-slate-500 hover:text-slate-800"
                )}
              >
                {tab.label}
              </Link>
            ))}
          </nav>

          {showMembers ? (
            <>
            {/* Submit CTA */}
            <div className="rounded-2xl bg-accent-50 border border-accent-200 p-6 mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent-600">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">{t("shareTitle")}</h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  {t("shareText")}
                </p>
              </div>
              <Link href="/bridge/repository/submit" className="btn-accent flex-shrink-0">
                {t("shareButton")}
              </Link>
            </div>

              {/* Categorised, filterable browser */}
              <RepositoryBrowser />
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {bestPractices.map((bp) => (
                <Link key={bp.slug} href={`/bridge/best-practices/${bp.slug}`} className="card-hover group block p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge variant="slate">
                      <Globe className="h-3 w-3 mr-1" />
                      {bp.country}
                    </Badge>
                    {bp.badges.slice(0, 2).map((b) => (
                      <Badge key={b} variant="blue">
                        {b}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="font-semibold text-slate-900 leading-snug group-hover:text-brand-700 transition-colors mb-2">
                    {bp.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4">{bp.subtitle}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                    {tb("explore")}
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
