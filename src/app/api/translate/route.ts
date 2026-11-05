import { NextRequest, NextResponse } from "next/server";
import { ValidationStatus, VisibilityStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { isLocale } from "@/i18n/config";
import { getOrCreateTranslations, TranslationUnavailableError } from "@/lib/translate-content";

// On-demand machine translation of user-written content. The text is always read from the
// database (never from the request), and only fields the caller is allowed to see are translated.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { entityType, entityId, locale } = body as { entityType?: string; entityId?: string; locale?: string };
  if (!entityId || !isLocale(locale) || (entityType !== "profile" && entityType !== "repository")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  let source: Record<string, string> = {};

  if (entityType === "profile") {
    const session = await getSession();
    const p = await prisma.organisationProfile.findUnique({ where: { id: entityId } });
    if (!p) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const isOwner = session?.user?.id === p.userId;
    const isAdmin = session?.user?.role === "ADMIN";
    if (!isOwner && !isAdmin) {
      if (p.validationStatus !== ValidationStatus.APPROVED || p.visibilityStatus === VisibilityStatus.PRIVATE) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
    }
    const full = isOwner || isAdmin || (Boolean(session) && p.visibilityStatus !== VisibilityStatus.PRIVATE);
    source = { description: p.description, mission: p.mission, dialogueExperience: p.dialogueExperience ?? "" };
    if (full) {
      source.opportunities = p.opportunities;
      source.needs = p.needs;
    }
  } else {
    const r = await prisma.repositoryInitiative.findUnique({ where: { id: entityId } });
    if (!r) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (r.publishStatus !== ValidationStatus.APPROVED) {
      const session = await getSession();
      if (session?.user?.role !== "ADMIN") return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    source = { title: r.title, description: r.description, results: r.results, actors: r.actors };
  }

  try {
    const translations = await getOrCreateTranslations(entityType, entityId, source, locale);
    return NextResponse.json({ translations });
  } catch (err) {
    if (err instanceof TranslationUnavailableError) {
      return NextResponse.json({ error: "unavailable" }, { status: 503 });
    }
    console.error("Translation failed", err);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
