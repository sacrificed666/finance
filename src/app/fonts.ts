import { Montserrat, Unbounded } from "next/font/google";

// Montserrat, self-hosted at build time; Cyrillic is preloaded too, for Ukrainian
export const montserrat = Montserrat({
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
  variable: "--font-montserrat",
});

// Unbounded, bold only, for titles and lead figures; loaded when text needs it
export const unbounded = Unbounded({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: "700",
  display: "swap",
  preload: false,
  variable: "--font-unbounded",
});
