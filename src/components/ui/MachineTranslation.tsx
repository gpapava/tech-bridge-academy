"use client";

import { createContext, useContext, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import toast from "react-hot-toast";
import { localeNames, type Locale } from "@/i18n/config";

interface Ctx {
  translations: Record<string, string> | null;
  showing: boolean;
}

const MachineTranslationContext = createContext<Ctx>({ translations: null, showing: false });

type Controls = { loading: boolean; run: () => void; showing: boolean; toggleOriginal: () => void };
const ControlsContext = createContext<Controls | null>(null);

export function MachineTranslationProvider({
  entityType,
  entityId,
  children,
}: {
  entityType: "profile" | "repository";
  entityId: string;
  children: React.ReactNode;
}) {
  const t = useTranslations("bridge.mt");
  const locale = useLocale();
  const [translations, setTranslations] = useState<Record<string, string> | null>(null);
  const [showing, setShowing] = useState(false);
  const [loading, setLoading] = useState(false);

  async function run() {
    if (translations) { setShowing(true); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entityType, entityId, locale }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error === "unavailable" ? t("unavailable") : t("failed"));
      setTranslations(data.translations);
      setShowing(true);
    } catch (err: any) {
      toast.error(err.message || t("failed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <ControlsContext.Provider value={{ loading, run, showing, toggleOriginal: () => setShowing(false) }}>
      <MachineTranslationContext.Provider value={{ translations, showing }}>{children}</MachineTranslationContext.Provider>
    </ControlsContext.Provider>
  );
}

export function MachineTranslationButton({ className = "" }: { className?: string }) {
  const t = useTranslations("bridge.mt");
  const locale = useLocale() as Locale;
  const c = useContext(ControlsContext);
  if (!c) return null;
  if (c.showing) {
    return (
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 ${className}`}>
        <Languages className="h-3.5 w-3.5" />
        <span>{t("machineNote", { language: localeNames[locale] })}</span>
        <button type="button" onClick={c.toggleOriginal} className="font-medium text-brand-700 hover:underline">
          {t("showOriginal")}
        </button>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={c.run}
      disabled={c.loading}
      className={`inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-brand-900 disabled:opacity-50 ${className}`}
    >
      <Languages className="h-4 w-4" />
      {c.loading ? t("translating") : t("translateTo", { language: localeNames[locale] })}
    </button>
  );
}

// Renders the translated text for `field` when the viewer has asked for it, otherwise the original.
export function MachineTranslated({ field, original }: { field: string; original: string }) {
  const { translations, showing } = useContext(MachineTranslationContext);
  return <>{showing && translations?.[field] ? translations[field] : original}</>;
}
