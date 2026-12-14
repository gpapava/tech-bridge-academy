"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import { services } from "./services";

export function Breadcrumbs() {
  const pathname = usePathname();
  const t = useTranslations();

  const section = services.find((s) => pathname.startsWith(`${s.href}/`));
  if (!section) return null;

  // Best-practice guides are listed inside the repository.
  const path = pathname.replace(/^\/bridge\/best-practices/, "/bridge/repository");
  const page = section.pages.find((p) => path === p.href || path.startsWith(`${p.href}/`));

  const trail = [{ href: section.href as string, label: t(`nav.${section.key}`) }];
  if (page) trail.push({ href: page.href, label: t(page.label) });

  return (
    <div className="border-b border-slate-200 bg-white">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto flex flex-wrap items-center gap-1.5 px-4 sm:px-6 lg:px-8 py-2.5 text-sm">
        {trail.map((crumb, i) => (
          <Fragment key={crumb.href}>
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-300" />}
            {crumb.href === pathname ? (
              <span aria-current="page" className="font-medium text-slate-800">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="text-slate-500 hover:text-slate-900 hover:underline">{crumb.label}</Link>
            )}
          </Fragment>
        ))}
      </nav>
    </div>
  );
}
