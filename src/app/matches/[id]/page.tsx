import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ValidationStatus } from "@prisma/client";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MatchReportText } from "@/components/matching/MatchReportText";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("pages.matchReport");
  return { title: t("title") };
}

export default async function MatchReportPage({ params }: { params: { id: string } }) {
  const session = await getSession();
  if (!session) redirect(`/auth/login?callbackUrl=/matches/${params.id}`);
  const t = await getTranslations("pages.matchReport");

  const match = await prisma.match.findUnique({
    where: { id: params.id },
    include: {
      profileA: { select: { id: true, name: true, userId: true, validationStatus: true } },
      profileB: { select: { id: true, name: true, userId: true, validationStatus: true } },
      report: { select: { content: true } },
    },
  });
  if (!match) notFound();

  // Admins see any report; the two organisations only once it has been sent to them.
  const sides = [match.profileA, match.profileB];
  const isMember = sides.some((p) => p.userId === session.user.id);
  const available = match.status === "SENT" && sides.every((p) => p.validationStatus === ValidationStatus.APPROVED);
  if (session.user.role !== "ADMIN" && !(isMember && available)) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link href="/dashboard" className="text-sm text-slate-500 hover:text-slate-800 underline underline-offset-4">
            {t("back")}
          </Link>

          <article className="card p-6 sm:p-8 mt-5">
            <h1 className="text-2xl font-bold text-slate-900">{t("title")}</h1>
            <p className="mt-2 text-slate-600">
              {sides.map((p, i) => (
                <span key={p.id}>
                  {i > 0 && " – "}
                  <Link href={`/bridge/profiles/${p.id}`} className="text-brand-700 underline underline-offset-4">{p.name}</Link>
                </span>
              ))}
            </p>
            <p className="mt-1 text-sm text-slate-500">{t("score", { score: match.score })}</p>
            <div className="mt-6 border-t border-slate-100 pt-6">
              {match.report ? (
                <MatchReportText content={match.report.content} />
              ) : (
                <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {match.reasons.map((r) => <li key={r}>{r}</li>)}
                </ul>
              )}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
