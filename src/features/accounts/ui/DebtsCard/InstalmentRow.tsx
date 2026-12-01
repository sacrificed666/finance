"use client";

import { useStore } from "@/app/hooks";
import type { RecurringRule } from "@/features/data/model/types";
import { useCategoryName } from "@/features/data/model/useCategoryName";
import { instalmentProgress } from "@/features/transactions/model/recurring";
import { useI18n } from "@/shared/i18n/useI18n";
import { formatMonthText, todayISO } from "@/shared/lib/date";
import { formatMoney } from "@/shared/lib/money";
import IconDisc from "@/shared/ui/IconDisc/IconDisc";
import ItemRow from "@/shared/ui/ItemRow/ItemRow";

// One purchase paid in parts: what is left, the payments made and the last one
const InstalmentRow = ({ rule }: { rule: RecurringRule }) => {
  const { state } = useStore();
  const { t } = useI18n();
  const category = useCategoryName();
  const entry = state.categories.find((item) => item.id === rule.categoryId);
  const progress = instalmentProgress(state, rule, todayISO());
  if (!progress || !rule.instalment) return null;
  const note = rule.note?.trim();
  const name = note === undefined || note === "" ? category(entry) : note;
  // A short amount in the plan's currency
  const money = (amount: number) => formatMoney(amount, rule.currency, { compact: true });

  return (
    <ItemRow
      href="/transactions"
      mark={
        <IconDisc colorSlot={entry?.colorSlot} size="lg">
          {entry?.icon ?? "💳"}
        </IconDisc>
      }
      title={name}
      meta={`${t("balance.instalment")} · ${money(rule.amount)}${t("common.perMonth")}`}
      value={`−${formatMoney(progress.left, rule.currency, { exact: true })}`}
      tone="expense"
      meter={{
        value: rule.instalment.total - progress.left,
        max: rule.instalment.total,
        label: t("balance.debt.paidLabel", { name }),
      }}
      detail={t("balance.instalment.paid", {
        paid: progress.paid,
        count: progress.count,
        month: formatMonthText(rule.endMonth ?? rule.startMonth),
      })}
    />
  );
};

export default InstalmentRow;
