import Link from "next/link";

import { cx } from "@/shared/lib/cx";
import { subjectTone } from "@/shared/lib/subjectTone";

import CountText from "../CountText/CountText";
import Icon from "../Icon/Icon";
import type { IconName } from "../Icon/icons";
import ProgressMeter from "../ProgressMeter/ProgressMeter";
import SubjectMark from "../SubjectMark/SubjectMark";

import styles from "./PageHero.module.scss";

export interface HeroStat {
  label: string;
  icon?: IconName;
  value: string;
  tone?: "income" | "expense";
  delta?: { text: string; good: boolean };
  hint?: string;
  href?: string;
  // A date or words, shown as written rather than counted up
  still?: boolean;
  // A share shown as a thin bar at the foot of the tile, such as a budget used
  meter?: { value: number; max: number; tone?: "accent" | "budget" | "expense" };
}

interface HeroStatCellProps {
  stat: HeroStat;
  wide?: boolean;
}

// One figure under a page's headline: a tile that links to its page if it has one
const HeroStatCell = ({ stat, wide = false }: HeroStatCellProps) => {
  const body = (
    <>
      <p className={styles.statLabel}>
        {stat.icon && <SubjectMark icon={stat.icon} />}
        <span className={styles.statName}>{stat.label}</span>
        {stat.href && <Icon name="arrowRight" size={12} strokeWidth={2.4} className={styles.statArrow} />}
      </p>
      <p className={cx(styles.statValue, stat.tone ? styles[stat.tone] : styles.plain)}>
        {stat.still ? stat.value : <CountText value={stat.value} />}
      </p>
      {stat.delta && (
        <p className={cx(styles.statDelta, stat.delta.good ? styles.income : styles.expense)}>{stat.delta.text}</p>
      )}
      {stat.hint && <p className={cx(styles.statHint, stat.delta && styles.statHintClose)}>{stat.hint}</p>}
      {stat.meter && (
        <span className={styles.statMeter}>
          <ProgressMeter value={stat.meter.value} max={stat.meter.max} tone={stat.meter.tone} label={stat.label} />
        </span>
      )}
    </>
  );
  return (
    <li className={cx(wide && styles.wideStat)}>
      {stat.href ? (
        <Link href={stat.href} style={subjectTone(stat.icon)} className={cx(styles.stat, styles.statLink)}>
          {body}
        </Link>
      ) : (
        <div style={subjectTone(stat.icon)} className={styles.stat}>
          {body}
        </div>
      )}
    </li>
  );
};

export default HeroStatCell;
