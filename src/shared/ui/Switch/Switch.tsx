import type { MouseEvent } from "react";

import { cx } from "@/shared/lib/cx";

import styles from "./Switch.module.scss";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

// How long a flip is marked, for the knob's stretch
const FLIP_MS = 400;

// Marks a flip by hand for a moment, so the knob stretches toward where it goes
const markFlip = (event: MouseEvent<HTMLButtonElement>, on: boolean) => {
  const button = event.currentTarget;
  button.dataset.flip = on ? "on" : "off";
  window.setTimeout(() => {
    delete button.dataset.flip;
  }, FLIP_MS);
};

// An on/off switch whose hit area reaches past the track
const Switch = ({ checked, onChange, label }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={(event) => {
      markFlip(event, !checked);
      onChange(!checked);
    }}
    className={cx(styles.switch, checked ? styles.on : styles.off)}
  >
    <span className={styles.knob} />
  </button>
);

export default Switch;
