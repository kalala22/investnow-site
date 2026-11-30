import type { ReactNode } from "react";

import { cx } from "@/components/ui/cx";

export type ContainerProps = {
  as?: "div" | "section" | "header" | "footer" | "nav" | "article";
  className?: string;
  children: ReactNode;
};

/** Conteneur centré de 1280 px avec les marges latérales de la charte (20 à 56 px). */
export function Container({ as: Tag = "div", className, children }: ContainerProps) {
  return <Tag className={cx("mx-auto w-full max-w-page px-gutter", className)}>{children}</Tag>;
}
