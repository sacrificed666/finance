import type { CSSProperties } from "react";

import { type IconName, SUBJECT_SLOT } from "@/shared/ui/Icon/icons";

// The light of a subject's colour, for the corner and the rim of its tile
export const subjectTone = (icon?: IconName): CSSProperties | undefined => {
  const slot = icon ? SUBJECT_SLOT[icon] : undefined;
  return slot === undefined ? undefined : { "--tone-rgb": `var(--series-${String(slot)}-rgb)` };
};
