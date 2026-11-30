import type { Metadata } from "next";

import { SessionForm } from "@/components/espace";
import { getFormationsDisponibles } from "@/lib/data";

export const metadata: Metadata = { title: "Créer une session" };

export default async function NouvelleSessionPage() {
  const formations = await getFormationsDisponibles();
  return <SessionForm formations={formations} />;
}
