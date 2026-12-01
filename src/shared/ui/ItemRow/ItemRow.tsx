import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cx } from "@/shared/lib/cx";

import ProgressMeter from "../ProgressMeter/ProgressMeter";

import styles from "./ItemRow.module.scss";

export interface ItemRowProps {
  // What leads the row: a disc with an emoji, a date, a logo
  mark?: ReactNode;
  title: ReactNode;
  // A chip beside the title, such as a status
  badge?: ReactNode;
  // The line under the title: when, where, how often
  meta?: ReactNode;
  // The figure at the end and the line under it
  value?: ReactNode;
  tone?: "income" | "expense" | "muted";
  sub?: ReactNode;
  // A control or a state at the end, such as a button or a chip; the row stays still
  action?: ReactNode;
  // A bar across the row under the words, such as spent of a limit
  meter?: ComponentProps<typeof ProgressMeter>;
  // The last line, under the bar
  detail?: ReactNode;
  // A row that does something: opens a sheet, or goes to a page
  onPress?: () => void;
  href?: string;
  // A row that picks a filter, chosen right now
  pressed?: boolean;
  // Paused, ended or planned, so it steps back
  idle?: boolean;
  // A row that destroys something, tinted red
  danger?: boolean;
  className?: string;
}

// One item of a list: its mark, its name and when, its figure, and maybe a bar
const ItemRow = ({
  mark,
  title,
  badge,
  meta,
  value,
  tone,
  sub,
  action,
  meter,
  detail,
  onPress,
  href,
  pressed,
  idle = false,
  danger = false,
  className,
}: ItemRowProps) => {
  const body = (
    <>
      {mark && <span className={styles.mark}>{mark}</span>}
      <span className={styles.main}>
        <span className={styles.titleLine}>
          <span className={styles.title}>{title}</span>
          {badge}
        </span>
        {meta && <span className={styles.meta}>{meta}</span>}
      </span>
      {(value !== undefined || Boolean(sub) || Boolean(action)) && (
        <span className={styles.end}>
          {value !== undefined && <span className={cx(styles.value, tone && styles[tone])}>{value}</span>}
          {sub && <span className={styles.sub}>{sub}</span>}
          {action && <span className={styles.action}>{action}</span>}
        </span>
      )}
      {(meter !== undefined || Boolean(detail)) && (
        <span className={styles.extra}>
          {meter && <ProgressMeter {...meter} />}
          {detail && <span className={styles.detail}>{detail}</span>}
        </span>
      )}
    </>
  );
  const row = cx(
    styles.row,
    Boolean(mark) && styles.marked,
    Boolean(action) && styles.acting,
    idle && styles.idle,
    danger && styles.danger,
    pressed && styles.picked,
  );
  let inner = <div className={row}>{body}</div>;
  if (href) {
    inner = (
      <Link href={href} className={cx(row, styles.live)}>
        {body}
      </Link>
    );
  } else if (onPress) {
    inner = (
      <button type="button" aria-pressed={pressed} onClick={onPress} className={cx(row, styles.live)}>
        {body}
      </button>
    );
  }
  return <li className={cx(styles.item, className)}>{inner}</li>;
};

interface ItemListProps {
  children: ReactNode;
  // Each row on a tile of its own, for a few rows that each do something
  tiles?: boolean;
  className?: string;
}

// The list the rows sit in, split by hairlines or each on a tile
export const ItemList = ({ children, tiles = false, className }: ItemListProps) => (
  <ul className={cx(tiles ? styles.tiles : styles.list, className)}>{children}</ul>
);

export default ItemRow;
