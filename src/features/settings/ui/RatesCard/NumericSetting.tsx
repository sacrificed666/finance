"use client";

import { useState } from "react";

import { parseAmount } from "@/shared/lib/money";
import SettingRow from "@/shared/ui/SettingRow/SettingRow";
import TextInput from "@/shared/ui/TextInput/TextInput";

import styles from "./RatesCard.module.scss";

interface NumericSettingProps {
  label: string;
  hint?: string;
  prefix?: string;
  value: number;
  isValid: (value: number) => boolean;
  onCommit: (value: number) => void;
}

// A number in a settings row, kept on Enter or blur; Escape undoes it
const NumericSetting = ({ label, hint, prefix, value, isValid, onCommit }: NumericSettingProps) => {
  const [draft, setDraft] = useState<string | null>(null);

  // Keeps the typed number when it is valid, and shows the stored one again
  const commit = () => {
    if (draft === null) return;
    const parsed = parseAmount(draft);
    if (Number.isFinite(parsed) && isValid(parsed)) onCommit(parsed);
    setDraft(null);
  };

  return (
    <SettingRow label={label} hint={hint}>
      <TextInput
        className={styles.input}
        aria-label={label}
        inputMode="decimal"
        prefix={prefix}
        value={draft ?? String(value)}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur();
          if (event.key === "Escape") setDraft(null);
        }}
      />
    </SettingRow>
  );
};

export default NumericSetting;
