"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { GitMerge, CheckCircle, ArrowRight, Lock, Send } from "lucide-react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";

const phaseSteps = ["1", "2", "3", "4", "5", "6"] as const;

export default function CoDesignPage() {
  const t = useTranslations("bridge.coDesign");
  const { data: session } = useSession();
  const [form, setForm] = useState({ title: "", description: "", partnerNotes: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) { toast.error(t("toast.signIn")); return; }
    setLoading(true);

    try {
      const res = await fetch("/api/co-design", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitted(true);
        toast.success(t("toast.success"));
      } else {
        toast.error(data.error ?? t("toast.failed"));
      }
    } catch {
      toast.error(t("toast.network"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <div className="bg-gradient-to-br from-brand-900 to-brand-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-brand-200 mb-6">
                <GitMerge className="h-4 w-4" />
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            {/* What is Co-Design */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-5">{t("whatTitle")}</h2>
              <div className="prose text-slate-600 leading-relaxed space-y-4">
                <p>{t("what1")}</p>
                <p>{t("what2")}</p>
              </div>

              <div className="mt-8 space-y-4">
                {([
                  { key: "forSchools", items: ["schoolBenefits.0", "schoolBenefits.1", "schoolBenefits.2", "schoolBenefits.3"] },
                  { key: "forCompanies", items: ["companyBenefits.0", "companyBenefits.1", "companyBenefits.2", "companyBenefits.3"] },
                ] as const).map(({ key, items }) => (
                  <div key={key} className="card p-5">
                    <h3 className="font-semibold text-slate-900 mb-3">{t(key)}</h3>
                    <ul className="space-y-2">
                      {items.map((i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle className="h-4 w-4 text-accent-500 flex-shrink-0 mt-0.5" />
                          {t(i)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Process Timeline */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">{t("howTitle")}</h2>
              <div className="space-y-1">
                {phaseSteps.map((step, i) => (
                  <div key={step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-800 text-sm font-bold text-white">
                        {step}
                      </div>
                      {i < phaseSteps.length - 1 && <div className="w-0.5 flex-1 bg-brand-100 my-1" />}
                    </div>
                    <div className={`pb-6 ${i < phaseSteps.length - 1 ? "" : ""}`}>
                      <h3 className="font-semibold text-slate-900 text-sm">{t(`phases.${i}.title`)}</h3>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{t(`phases.${i}.desc`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Request Form */}
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-slate-900">{t("form.title")}</h2>
              <p className="text-slate-500 mt-2">
                {t("form.intro")}
              </p>
            </div>

            {!session ? (
              <div className="card p-10 text-center border-2 border-dashed border-slate-200">
                <Lock className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                <h3 className="font-semibold text-slate-700">{t("form.signInTitle")}</h3>
                <p className="text-sm text-slate-400 mt-2">{t("form.signInText")}</p>
                <div className="flex justify-center gap-3 mt-6">
                  <Link href="/auth/login" className="btn-primary">{t("form.signIn")}</Link>
                  <Link href="/auth/register" className="btn-secondary">{t("form.register")}</Link>
                </div>
              </div>
            ) : submitted ? (
              <div className="card p-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-50 mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-accent-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{t("form.doneTitle")}</h3>
                <p className="text-slate-500 mt-3 leading-relaxed">
                  {t("form.doneText")}
                </p>
                <Link href="/dashboard" className="btn-primary mt-6">
                  {t("form.back")}
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-8 space-y-6">
                <div>
                  <label className="label">{t("form.titleLabel")}</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="input"
                    placeholder={t("form.titlePh")}
                    required
                  />
                </div>

                <div>
                  <label className="label">{t("form.descLabel")}</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="input min-h-[150px]"
                    placeholder={t("form.descPh")}
                    required
                    rows={6}
                  />
                </div>

                <div>
                  <label className="label">{t("form.notesLabel")}</label>
                  <textarea
                    value={form.partnerNotes}
                    onChange={(e) => setForm({ ...form, partnerNotes: e.target.value })}
                    className="input"
                    placeholder={t("form.notesPh")}
                    rows={3}
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      {t("form.submitting")}
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="h-5 w-5" />
                      {t("form.submit")}
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
