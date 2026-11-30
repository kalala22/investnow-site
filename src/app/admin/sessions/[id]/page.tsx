import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SessionForm } from "@/components/espace";
import { getFormationsDisponibles, getSession } from "@/lib/data";

// Rendu à la requête (données de session / paramètres d'URL) : à convertir en <Suspense> plus tard.
export const instant = false;

export const metadata: Metadata = { title: "Modifier la session" };

type Props = { params: Promise<{ id: string }> };

export default async function ModifierSessionPage({ params }: Props) {
  const { id } = await params;
  const [session, formations] = await Promise.all([getSession(id), getFormationsDisponibles()]);
  if (!session) notFound();
  return <SessionForm session={session} formations={formations} />;
}
