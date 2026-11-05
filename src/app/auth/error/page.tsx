import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

const ERROR_KEYS = ["Configuration", "AccessDenied", "Verification", "Default"] as const;

export default function AuthErrorPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const t = useTranslations("pages.authError");
  const key = ERROR_KEYS.find((k) => k === searchParams.error) ?? "Default";
  const message = t(key);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 mx-auto mb-6">
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">{t("title")}</h1>
          <p className="text-slate-500 mb-8 leading-relaxed">{message}</p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/auth/login" className="btn-primary">
              {t("tryAgain")}
            </Link>
            <Link href="/" className="btn-secondary">
              {t("home")}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
