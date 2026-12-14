import { GraduationCap, Building2, GitMerge } from "lucide-react";

// Single source for the service areas and their sub-pages (sidebar, mobile menu, breadcrumbs).
// `label` is a full translation key; `roles` limits who can open a page.
export interface ServicePage {
  href: string;
  label: string;
  roles?: string[];
}

export const services = [
  {
    href: "/schools",
    key: "schools",
    icon: GraduationCap,
    color: "text-target-schools",
    activeBg: "bg-target-schools/10",
    pages: [
      { href: "/schools/networking", label: "schoolsArea.index.s.networking.title" },
      { href: "/schools/staff-development", label: "schoolsArea.index.s.staff.title", roles: ["SCHOOL", "ADMIN"] },
      { href: "/schools/observatory", label: "schoolsArea.index.s.observatory.title", roles: ["SCHOOL", "ADMIN"] },
    ] as ServicePage[],
  },
  {
    href: "/smes",
    key: "smes",
    icon: Building2,
    color: "text-target-smes",
    activeBg: "bg-target-smes/10",
    pages: [
      { href: "/smes/networking", label: "smesArea.index.s.networking.title" },
      { href: "/smes/coaching", label: "smesArea.index.s.coaching.title", roles: ["COMPANY", "ADMIN"] },
    ] as ServicePage[],
  },
  {
    href: "/bridge",
    key: "bridge",
    icon: GitMerge,
    color: "text-target-bridge",
    activeBg: "bg-target-bridge/10",
    pages: [
      { href: "/bridge/profiles", label: "bridge.index.areas.directory.title" },
      { href: "/bridge/networking", label: "bridge.index.areas.networking.title" },
      { href: "/bridge/map", label: "bridge.index.areas.map.title" },
      { href: "/bridge/co-design", label: "bridge.index.areas.coDesign.title" },
      { href: "/bridge/repository", label: "bridge.index.areas.repository.title" },
      { href: "/bridge/educational-collaboration", label: "bridge.index.areas.eduCollab.title" },
      { href: "/bridge/career-guidance", label: "bridge.index.areas.career.title" },
    ] as ServicePage[],
  },
] as const;
