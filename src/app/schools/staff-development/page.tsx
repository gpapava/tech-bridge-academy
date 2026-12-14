import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { BookOpen, Calendar, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { StaffResourceList } from "@/components/schools/StaffResourceList";
import Link from "next/link";
import { getEduWidget } from "@/data/edu-widgets";
import { getLocale } from "next-intl/server";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("schoolsArea.staff");
  return { title: t("meta") };
}

export default async function StaffDevelopmentPage() {
  const t = await getTranslations("schoolsArea.staff");
  const locale = await getLocale();
  const session = await getSession();
  if (!session || (session.user.role !== "SCHOOL" && session.user.role !== "ADMIN")) {
    redirect("/dashboard");
  }

  const resources = await prisma.educationalResource.findMany({
    where: { isPublished: true, OR: [{ targetRole: null }, { targetRole: "SCHOOL" }] },
    orderBy: { createdAt: "desc" },
  });

  // A card with nothing to open is a dead end, so only list resources that have a file or link.
  const openable = resources.filter((r) => r.fileUrl || r.externalUrl);

  const guides = ["schools-partnership-guide", "language-of-competences", "teacher-self-assessment-wbl", "challenge"]
    .flatMap((slug) => getEduWidget(slug) ?? []);
  const te = await getTranslations("bridge.eduCollab");

  const events = await prisma.event.findMany({
    where: {
      isPublished: true,
      startDate: { gte: new Date() },
      OR: [{ targetRole: null }, { targetRole: "SCHOOL" }],
    },
    orderBy: { startDate: "asc" },
    take: 5,
  });

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-900 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-blue-200 mb-6">
                <BookOpen className="h-4 w-4" />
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Resources */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold text-slate-900 mb-5">{t("guides")}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                {guides.map((w) => (
                  <Link key={w.slug} href={`/bridge/educational-collaboration/${w.slug}`} className="card-hover block p-5 group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 flex-shrink-0">
                        <BookOpen className="h-5 w-5 text-blue-600" />
                      </div>
                      <Badge variant="slate">{te(`types.${w.resourceType}`)}</Badge>
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2 leading-snug group-hover:text-brand-700">{w.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">{w.description}</p>
                  </Link>
                ))}
              </div>
              {openable.length > 0 && <StaffResourceList resources={openable} />}
            </div>

            {/* Sidebar */}
            <div>
              <div className="card p-5 mb-5">
                <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-brand-600" />
                  {t("eventsTitle")}
                </h3>
                {events.length === 0 ? (
                  <p className="text-sm text-slate-400">{t("noEvents")}</p>
                ) : (
                  <div className="space-y-3">
                    {events.map((ev) => (
                      <div key={ev.id} className="rounded-lg bg-slate-50 border border-slate-100 p-3">
                        <p className="text-sm font-medium text-slate-800">{ev.title}</p>
                        <p className="text-xs text-slate-400 mt-1">
                          {new Date(ev.startDate).toLocaleDateString(locale, { day: "numeric", month: "long" })}
                          {ev.isVirtual ? ` · ${t("online")}` : ev.location ? ` · ${ev.location}` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="card p-5 bg-blue-50 border-blue-100">
                <h3 className="font-semibold text-slate-900 mb-2">{t("topicsTitle")}</h3>
                <div className="flex flex-wrap gap-2">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <Badge key={i} variant="blue" className="text-xs">{t(`topics.${i}`)}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-blue-800 to-blue-950 p-8 text-center mt-12">
            <Users className="h-10 w-10 text-blue-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">{t("ctaTitle")}</h2>
            <p className="text-blue-200 text-sm max-w-lg mx-auto leading-relaxed mb-6">
              {t("ctaText")}
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link href="/bridge/profiles?orgType=COMPANY" className="btn-accent">
                {t("browse")}
              </Link>
              <Link href="/bridge/co-design" className="btn-secondary bg-white/10 text-white border-white/20 hover:bg-white/20">
                {t("coDesign")}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
