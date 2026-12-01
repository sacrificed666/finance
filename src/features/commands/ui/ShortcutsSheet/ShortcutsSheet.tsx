"use client";

import { Fragment, useEffect, useState } from "react";

import { SHORTCUTS_EVENT } from "@/features/commands/model/palette";
import { useI18n } from "@/shared/i18n/useI18n";
import Sheet from "@/shared/ui/Sheet/Sheet";

import styles from "./ShortcutsSheet.module.scss";

// A key, or a word between keys
type Part = { key: string } | { word: string };

// The keys the app answers to, in a sheet that ? or the palette opens
const ShortcutsSheet = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  // Opens on the event that ? or the palette sends
  useEffect(() => {
    // Shows the list
    const show = () => setOpen(true);
    window.addEventListener(SHORTCUTS_EVENT, show);
    return () => window.removeEventListener(SHORTCUTS_EVENT, show);
  }, []);
  const rows: readonly { parts: readonly Part[]; text: string }[] = [
    { parts: [{ key: "Ctrl" }, { word: "/" }, { key: "⌘" }, { word: "+" }, { key: "K" }], text: t("palette.title") },
    { parts: [{ key: "/" }], text: t("keys.search") },
    { parts: [{ key: "N" }], text: t("dash.addExpense") },
    { parts: [{ key: "I" }], text: t("keys.income") },
    { parts: [{ key: "H" }], text: t("keys.amounts") },
    { parts: [{ key: "1" }, { word: "…" }, { key: "8" }], text: t("keys.pages") },
    { parts: [{ key: "[" }, { word: "/" }, { key: "]" }], text: t("keys.periods") },
    { parts: [{ key: "?" }], text: t("keys.help") },
    { parts: [{ key: "Esc" }], text: t("keys.close") },
  ];
  return (
    <Sheet open={open} onClose={() => setOpen(false)} title={t("keys.title")}>
      <dl className={styles.list}>
        {rows.map((row) => (
          <div key={row.text} className={styles.row}>
            <dt className={styles.keys}>
              {row.parts.map((part, index) => (
                <Fragment key={`${String(index)}-${"key" in part ? part.key : part.word}`}>
                  {"key" in part ? <kbd className={styles.key}>{part.key}</kbd> : <span>{part.word}</span>}
                </Fragment>
              ))}
            </dt>
            <dd className={styles.text}>{row.text}</dd>
          </div>
        ))}
      </dl>
    </Sheet>
  );
};

export default ShortcutsSheet;
