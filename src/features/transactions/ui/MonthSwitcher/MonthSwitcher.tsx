"use client";

import { PLANNING_HORIZON_MONTHS } from "@/features/transactions/model/schedules";
import { useI18n } from "@/shared/i18n/useI18n";
import { addMonths, currentMonth, formatMonth, monthDiff } from "@/shared/lib/date";
import PeriodSteps from "@/shared/ui/PeriodSteps/PeriodSteps";
import PopMenu, { PopMenuButton } from "@/shared/ui/PopMenu/PopMenu";

import styles from "./MonthSwitcher.module.scss";

interface MonthSwitcherProps {
  month: string;
  onChange: (month: string) => void;
  // A month's figure for its row in the list, such as what went out
  detail?: (month: string) => string;
}

// How many months back the list offers; the steps go further
const MONTHS_BACK = 11;

// The months of the list, the latest planned first, down to a year back
const monthsAround = (thisMonth: string): string[] =>
  Array.from({ length: PLANNING_HORIZON_MONTHS + MONTHS_BACK }, (_, index) =>
    addMonths(thisMonth, PLANNING_HORIZON_MONTHS - 1 - index),
  );

// Steps through the months as far as plans reach, the month opening a list of them
const MonthSwitcher = ({ month, onChange, detail }: MonthSwitcherProps) => {
  const { t } = useI18n();
  const thisMonth = currentMonth();
  const atLatest = monthDiff(thisMonth, month) >= PLANNING_HORIZON_MONTHS - 1;
  return (
    <PeriodSteps
      label={t("month.months")}
      previousLabel={t("month.previous")}
      nextLabel={t("month.next")}
      onStep={(direction) => onChange(addMonths(month, direction))}
      atLatest={atLatest}
      now={month === thisMonth ? null : { label: t("month.backToThis"), onGo: () => onChange(thisMonth) }}
    >
      <PopMenu
        label={t("month.pick")}
        icon="calendar"
        text={formatMonth(month)}
        align="start"
        wide
        className={styles.month}
      >
        {monthsAround(thisMonth).map((option) => (
          <PopMenuButton
            key={option}
            icon={option > thisMonth ? "repeat" : "calendar"}
            aria-current={option === month ? "true" : undefined}
            trailing={detail?.(option)}
            onClick={() => onChange(option)}
          >
            {formatMonth(option)}
            {option === thisMonth && <span className={styles.tag}>{t("month.this")}</span>}
            {option > thisMonth && <span className={styles.tag}>{t("palette.planned")}</span>}
          </PopMenuButton>
        ))}
      </PopMenu>
    </PeriodSteps>
  );
};

export default MonthSwitcher;
