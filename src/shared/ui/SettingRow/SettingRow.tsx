import type { ReactNode } from "react";

import { cx } from "@/shared/lib/cx";

import styles from "./SettingRow.module.scss";

interface SettingRowProps {
  label: string;
  hint?: ReactNode;
  // The control, which names itself; wide ones take the whole row under the words
  children: ReactNode;
  wide?: boolean;
  // A picker as wide as its longest choice, instead of its own width
  picker?: boolean;
}

// One setting a row: its name and hint on the left, its control on the right
const SettingRow = ({ label, hint, children, wide = false, picker = false }: SettingRowProps) => (
  <div className={cx(styles.row, wide && styles.wide)}>
    <div className={styles.text}>
      <p className={styles.label}>{label}</p>
      {hint && <p className={styles.hint}>{hint}</p>}
    </div>
    <div className={cx(styles.control, picker && styles.picker)}>{children}</div>
  </div>
);

// Settings one under another, split by hairlines
export const SettingRows = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cx(styles.rows, className)}>{children}</div>
);

export default SettingRow;
