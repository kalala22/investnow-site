import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/inter-tight/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Investnow",
    template: "%s · Investnow",
  },
  description:
    "Investnow, ONG basée à Kinshasa : formations certifiantes, accompagnement et accès au financement pour les jeunes et les entrepreneurs.",
};

// Racine du site : polices auto-hébergées, langue française, fond blanc.
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body className="flex min-h-dvh flex-col bg-white font-sans text-body text-ink">{children}</body>
    </html>
  );
}
