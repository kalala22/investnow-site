import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AdminHeader, PageTransition, SkipLink } from "@/components/layout";

export const metadata: Metadata = {
  title: { default: "Administration", template: "%s · Administration · Investnow" },
  robots: { index: false, follow: false },
};

// Espace admin : en-tête noir (fixe pendant les transitions), fond surface, fondu enchaîné
// entre les rubriques, sans pied de page public.
export default function AdminLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <SkipLink />
      <AdminHeader />
      <main id="contenu" className="flex-1 bg-surface tone-surface">
        <PageTransition>{children}</PageTransition>
      </main>
    </>
  );
}
