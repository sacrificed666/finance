"use client";

import { useStore } from "@/app/hooks";
import { goalsSummary, type GoalProgress } from "@/features/accounts/model/goals";
import { accountColorSlot } from "@/features/accounts/model/kinds";
import AccountMark from "@/features/accounts/ui/AccountMark/AccountMark";
import type { Goal } from "@/features/data/model/types";
import { useI18n } from "@/shared/i18n/useI18n";
import { formatDate, todayISO } from "@/shared/lib/date";
import { formatMoney, formatPercent } from "@/shared/lib/money";
import AddButton from "@/shared/ui/AddButton/AddButton";
import Card from "@/shared/ui/Card/Card";
import IconDisc from "@/shared/ui/IconDisc/IconDisc";
import ItemRow, { ItemList } from "@/shared/ui/ItemRow/ItemRow";

import styles from "./GoalsCard.module.scss";

// How many unfinished goals the card lists
const SHOWN = 4;

// The colour slot of goals of their own, beside the colours of account kinds
const GOAL_SLOT = 6;

interface GoalsCardProps {
  onAdd: () => void;
  onEdit: (goal: Goal) => void;
}

// The goals closest to done with what each still needs; the total is in the hero
const GoalsCard = ({ onAdd, onEdit }: GoalsCardProps) => {
  const { state } = useStore();
  const { t } = useI18n();
  const base = state.settings.baseCurrency;
  const { goals, reached, perMonth } = goalsSummary(state, todayISO());
  if (goals.length === 0) return null;
  const closest = goals
    .filter((goal) => goal.progress < 1)
    .toSorted((a, b) => b.progress - a.progress)
    .slice(0, SHOWN);
  const done = goals.filter((goal) => goal.progress >= 1 && goal.goal);
  const monthly = perMonth > 0.5 && (
    <p className={styles.monthly}>
      {t("balance.goals.monthly", { amount: formatMoney(perMonth, base, { compact: true }) })}
    </p>
  );

  // One goal as a row: what is saved of what, by when, the share and what is left
  const row = (item: GoalProgress) => {
    const own = item.goal;
    const saved = `${formatMoney(item.have, item.currency, { compact: true })} / ${formatMoney(item.target, item.currency, { compact: true })}`;
    return (
      <ItemRow
        key={item.key}
        onPress={own ? () => onEdit(own) : undefined}
        mark={
          <IconDisc colorSlot={item.account ? accountColorSlot(item.account.kind) : GOAL_SLOT} size="md">
            {item.account ? <AccountMark account={item.account} /> : item.goal?.icon}
          </IconDisc>
        }
        title={item.name}
        meta={item.deadline ? `${saved} · ${t("balance.goal.by", { date: formatDate(item.deadline) })}` : saved}
        value={formatPercent(Math.min(1, item.progress) * 100, 0)}
        sub={
          item.progress >= 1
            ? t("balance.goal.reached")
            : t("balance.goal.toGo", { amount: formatMoney(item.target - item.have, item.currency, { compact: true }) })
        }
        meter={{
          value: Math.min(item.have, item.target),
          max: item.target,
          label: t("balance.goal.label", { name: item.name }),
        }}
      />
    );
  };

  return (
    <Card
      title={t("balance.goals")}
      note={t("balance.goals.subtitle", { reached, total: goals.length })}
      icon="target"
      action={<AddButton size="sm" onClick={onAdd} label={t("common.add")} />}
    >
      {closest.length > 0 && (
        <div>
          {goals.length > 1 && <p className={styles.title}>{t("balance.goals.closest")}</p>}
          <ItemList>{closest.map(row)}</ItemList>
        </div>
      )}
      {done.length > 0 && <ItemList>{done.map(row)}</ItemList>}
      {monthly}
    </Card>
  );
};

export default GoalsCard;
