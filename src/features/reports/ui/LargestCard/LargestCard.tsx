"use client";

import type { Report } from "@/features/reports/model/report";
import { useReportLabels } from "@/features/reports/model/useReportLabels";
import { useI18n } from "@/shared/i18n/useI18n";
import { formatDateShort } from "@/shared/lib/date";
import { formatPercent } from "@/shared/lib/money";
import Card from "@/shared/ui/Card/Card";
import IconDisc from "@/shared/ui/IconDisc/IconDisc";
import ItemRow, { ItemList } from "@/shared/ui/ItemRow/ItemRow";
import Money from "@/shared/ui/Money/Money";

interface LargestCardProps {
  largest: Report["largest"];
  // All that went out in the period, for each entry's share of it
  spent?: number;
}

// The period's five largest spendings
const LargestCard = ({ largest, spent = 0 }: LargestCardProps) => {
  const { t } = useI18n();
  const { categoryMark } = useReportLabels();
  if (largest.length === 0) return null;
  return (
    <Card title={t("reports.largest")} icon="receipt">
      <ItemList>
        {largest.map(({ tx, base }) => {
          const { icon, name, slot } = categoryMark(tx.categoryId);
          const named = Boolean(tx.note?.trim());
          return (
            <ItemRow
              key={tx.id}
              mark={
                <IconDisc colorSlot={slot} size="md">
                  {icon}
                </IconDisc>
              }
              title={named ? tx.note : name}
              meta={named ? `${formatDateShort(tx.date)} · ${name}` : formatDateShort(tx.date)}
              value={<Money amount={-tx.amount} currency={tx.currency} sign compact />}
              tone="expense"
              sub={spent > 0 ? t("tx.places.share", { pct: formatPercent((base / spent) * 100, 0) }) : undefined}
            />
          );
        })}
      </ItemList>
    </Card>
  );
};

export default LargestCard;
