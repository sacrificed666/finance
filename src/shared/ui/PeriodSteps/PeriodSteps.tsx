import type { ReactNode } from "react";

import { cx } from "@/shared/lib/cx";

import Icon from "../Icon/Icon";

import styles from "./PeriodSteps.module.scss";

interface PeriodStepsProps {
  // What the steps walk, for screen readers: months, quarters, years
  label: string;
  previousLabel: string;
  nextLabel: string;
  onStep: (direction: 1 | -1) => void;
  // The newest period: the step forward stays in place, greyed
  atLatest?: boolean;
  // The way back to the period now, while another one is shown
  now?: { label: string; onGo: () => void } | null;
  // The period in words, or a button that opens a list of periods
  children: ReactNode;
}

// A capsule: a step back, the period and a step forward, [ and ] on the keys
const PeriodSteps = ({
  label,
  previousLabel,
  nextLabel,
  onStep,
  atLatest = false,
  now,
  children,
}: PeriodStepsProps) => (
  <div className={styles.row}>
    <nav className={styles.steps} aria-label={label}>
      <button
        type="button"
        aria-label={previousLabel}
        title={`${previousLabel} · [`}
        aria-keyshortcuts="["
        data-key="["
        onClick={() => onStep(-1)}
        className={styles.step}
      >
        <Icon name="chevronLeft" size={16} strokeWidth={2.2} />
      </button>
      {children}
      <button
        type="button"
        aria-label={nextLabel}
        title={atLatest ? nextLabel : `${nextLabel} · ]`}
        aria-keyshortcuts={atLatest ? undefined : "]"}
        data-key={atLatest ? undefined : "]"}
        disabled={atLatest}
        onClick={() => onStep(1)}
        className={cx(styles.step, atLatest && styles.off)}
      >
        <Icon name="chevronRight" size={16} strokeWidth={2.2} />
      </button>
    </nav>
    {now && (
      <button type="button" onClick={now.onGo} className={styles.now}>
        {now.label}
      </button>
    )}
  </div>
);

// The period in words in the middle of the capsule
export const PeriodName = ({ children }: { children: ReactNode }) => <span className={styles.name}>{children}</span>;

export default PeriodSteps;
