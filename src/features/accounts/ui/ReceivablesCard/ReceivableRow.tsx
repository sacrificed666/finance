"use client";

import type { Receivable } from "@/features/data/model/types";
import { useI18n } from "@/shared/i18n/useI18n";
import { cx } from "@/shared/lib/cx";
import { formatDate } from "@/shared/lib/date";
import { formatMoney } from "@/shared/lib/money";
import IconDisc from "@/shared/ui/IconDisc/IconDisc";
import ItemRow from "@/shared/ui/ItemRow/ItemRow";

import styles from "./ReceivablesCard.module.scss";

interface ReceivableRowProps {
  receivable: Receivable;
  today: string;
  onEdit: (receivable: Receivable) => void;
}

// One loan: who owes, when it is due or late, what is left and what came back
const ReceivableRow = ({ receivable, today, onEdit }: ReceivableRowProps) => {
  const { t } = useI18n();
  const settled = receivable.repaid >= receivable.amount;
  const late = !settled && receivable.dueDate !== undefined && receivable.dueDate < today;
  const repaid = t("receivables.repaidOf", {
    repaid: formatMoney(receivable.repaid, receivable.currency, { compact: true }),
    amount: formatMoney(receivable.amount, receivable.currency, { compact: true }),
  });
  let status = t("receivables.lentOn", { date: formatDate(receivable.date) });
  if (settled) status = t("receivables.settled");
  else if (late && receivable.dueDate) status = t("receivables.overdue", { date: formatDate(receivable.dueDate) });
  else if (receivable.dueDate) status = t("receivables.dueOn", { date: formatDate(receivable.dueDate) });

  return (
    <ItemRow
      onPress={() => onEdit(receivable)}
      idle={settled}
      mark={
        <IconDisc colorSlot={late ? 13 : 4} size="lg">
          {receivable.icon}
        </IconDisc>
      }
      title={receivable.name}
      meta={<span className={cx(late && styles.late)}>{status}</span>}
      value={formatMoney(Math.max(0, receivable.amount - receivable.repaid), receivable.currency, { compact: true })}
      tone={settled ? "muted" : "income"}
      meter={
        receivable.repaid > 0 && !settled
          ? { value: receivable.repaid, max: receivable.amount, label: repaid }
          : undefined
      }
      detail={receivable.repaid > 0 && !settled ? repaid : undefined}
    />
  );
};

export default ReceivableRow;
