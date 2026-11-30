import type { ReactNode } from "react";

import { Eyebrow, Heading, Lead } from "@/components/ui";

/** En-tête d'une page de liste admin : titre et texte à gauche, action principale à droite. */
export function AdminIntro({
  title,
  lead,
  eyebrow,
  action,
}: {
  title: string;
  lead?: string;
  eyebrow?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
      <div className="flex flex-col gap-3">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Heading level="page">{title}</Heading>
        {lead ? <Lead className="max-w-[620px]">{lead}</Lead> : null}
      </div>
      {action ? <div className="flex flex-wrap gap-3">{action}</div> : null}
    </div>
  );
}
