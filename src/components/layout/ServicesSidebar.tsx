"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { services } from "./services";

export function ServicesSidebar() {
  const pathname = usePathname();
  const t = useTranslations();
  const { data: session } = useSession();
  const role = session?.user?.role;
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => setOpen(null), [pathname]);

  return (
    <aside
      className="hidden lg:flex lg:flex-col fixed left-0 top-[104px] bottom-0 z-40 w-20 bg-white border-r border-slate-200 shadow-sm"
      aria-label={t("nav.ourServices")}
    >
      <p className="px-2 pt-4 pb-2 text-center text-[10px] font-semibold text-slate-400 uppercase tracking-wider leading-tight">
        {t("nav.ourServices")}
      </p>
      <nav className="flex flex-col py-2">
        {services.map((item) => {
          const label = t(`nav.${item.key}`);
          const isActive = pathname.startsWith(item.href);
          return (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => setOpen(item.key)}
              onMouseLeave={() => setOpen(null)}
              onFocus={() => setOpen(item.key)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
              }}
              onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
            >
              <Link
                href={item.href}
                onClick={() => setOpen(null)}
                aria-expanded={open === item.key}
                className={cn(
                  "flex flex-col items-center gap-1.5 px-2 py-3 text-center transition-colors",
                  isActive ? item.activeBg : "hover:bg-slate-50"
                )}
              >
                <item.icon className={cn("h-5 w-5 flex-shrink-0", item.color)} />
                <span
                  className={cn(
                    "font-medium leading-tight",
                    label.length > 10 ? "text-[9px]" : "text-[11px]",
                    item.color
                  )}
                >
                  {label}
                </span>
              </Link>

              {open === item.key && (
                <div className="absolute left-full top-0 w-64 rounded-r-xl border border-slate-200 bg-white py-2 shadow-lg">
                  <p className={cn("px-4 pb-1 text-xs font-semibold uppercase tracking-wider", item.color)}>{label}</p>
                  {item.pages.map((page) => (
                    <Link
                      key={page.href}
                      href={page.href}
                      onClick={() => setOpen(null)}
                      className={cn(
                        "flex items-center justify-between gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50",
                        pathname.startsWith(page.href) && "bg-slate-100 font-medium"
                      )}
                    >
                      {t(page.label)}
                      {page.roles && !page.roles.includes(role ?? "") && <Lock className="h-3.5 w-3.5 flex-shrink-0 text-slate-400" />}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
