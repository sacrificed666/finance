"use client";

import { useStore } from "@/app/hooks";
import type { Budget } from "@/features/data/model/types";
import { useCategoryName } from "@/features/data/model/useCategoryName";
import { budgetProgress, isYearly, runsOutOn } from "@/features/transactions/model/budgets";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { formatDateShort, todayISO } from "@/shared/lib/date";
import { formatMoney, formatPercent } from "@/shared/lib/money";
import IconDisc from "@/shared/ui/IconDisc/IconDisc";
import ItemRow from "@/shared/ui/ItemRow/ItemRow";

import styles from "./BudgetsCard.module.scss";

interface BudgetRowProps {
  budget: Budget;
  month: string;
  onOpen: (budget: Budget) => void;
}

// One budget: its spending against the limit, a meter and when it runs out
const BudgetRow = ({ budget, month, onOpen }: BudgetRowProps) => {
  const { state } = useStore();
  const { t, tp } = useI18n();
  const category = useCategoryName();
  const entry = state.categories.find((item) => item.id === budget.categoryId);
  const { limit, spent, carried, moved, share } = budgetProgress(state, budget, month);
  const over = spent > limit;
  const yearly = isYearly(budget);
  const runsOut = runsOutOn(spent, limit, month, todayISO(), yearly);
  const subcategories = state.categories.filter((item) => item.parentId === budget.categoryId).length;
  const hasCarried = carried > 0.5;
  // A short amount in the budget's currency
  const money = (amount: number) => formatMoney(amount, budget.currency, { compact: true });
  // Under the meter: when it runs out, what carried over, the subcategories
  const notes: { text: string; warn: boolean }[] = [];
  if (yearly) notes.push({ text: t("tx.budgets.forYear", { year: month.slice(0, 4) }), warn: false });
  if (runsOut) notes.push({ text: t("tx.budgets.runsOut", { date: formatDateShort(runsOut) }), warn: true });
  if (hasCarried) notes.push({ text: t("tx.budgets.carried", { amount: money(carried) }), warn: false });
  if (moved > 0.5) notes.push({ text: t("tx.budgets.movedIn", { amount: money(moved) }), warn: false });
  if (moved < -0.5) notes.push({ text: t("tx.budgets.movedOut", { amount: money(-moved) }), warn: false });
  if (subcategories > 0) notes.push({ text: tp("tx.budgets.withSubs", subcategories), warn: false });

  return (
    <ItemRow
      onPress={() => onOpen(budget)}
      mark={
        <IconDisc colorSlot={entry?.colorSlot} size="md">
          {entry?.icon ?? "❓"}
        </IconDisc>
      }
      title={category(entry)}
      meta={
        <span className={cx(over && styles.overAmounts)}>
          {t("tx.budgets.of", { spent: money(spent), limit: money(limit) })}
        </span>
      }
      value={formatPercent(share * 100, 0)}
      tone={over ? "expense" : "muted"}
      meter={{ value: spent, max: limit, tone: "budget", label: t("tx.budgets.itemLabel", { name: category(entry) }) }}
      detail={
        notes.length > 0 ? (
          <>
            {notes.map((note, index) => (
              <span key={note.text} className={cx(note.warn && styles.runsOut)}>
                {index > 0 && " · "}
                {note.text}
              </span>
            ))}
          </>
        ) : undefined
      }
    />
  );
};

export default BudgetRow;
