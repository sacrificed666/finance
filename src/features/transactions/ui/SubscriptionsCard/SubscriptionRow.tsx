"use client";

import { monthlyPrice, nextCharge } from "@/features/dashboard/model/subscriptionsDue";
import type { SubscriptionStatus } from "@/features/data/model/finmath";
import type { Subscription } from "@/features/data/model/types";
import { scheduleWhen } from "@/features/transactions/model/scheduleText";
import StatusBadge from "@/features/transactions/ui/StatusBadge/StatusBadge";
import { useI18n } from "@/shared/i18n/useI18n";
import { formatMonthText, formatRelativeDay, todayISO } from "@/shared/lib/date";
import { formatMoney } from "@/shared/lib/money";
import IconDisc from "@/shared/ui/IconDisc/IconDisc";
import ItemRow from "@/shared/ui/ItemRow/ItemRow";
import Money from "@/shared/ui/Money/Money";
import Unit from "@/shared/ui/Unit/Unit";

interface SubscriptionRowProps {
  subscription: Subscription;
  status: SubscriptionStatus;
  colorSlot: number;
  onOpen: (subscription: Subscription) => void;
}

// One subscription: its status, when it charges and its monthly cost
const SubscriptionRow = ({ subscription, status, colorSlot, onOpen }: SubscriptionRowProps) => {
  const { t } = useI18n();
  const monthly = subscription.period === "monthly";
  const today = todayISO();
  const next = status === "ended" ? null : nextCharge(subscription, today);
  // When it charges, then when it starts or ends if that matters this month
  const schedule = [
    monthly
      ? scheduleWhen(t, subscription)
      : `${formatMoney(subscription.price, subscription.currency)} · ${scheduleWhen(t, subscription)}`,
    next ? t("tx.subs.nextIn", { when: formatRelativeDay(next, today) }) : null,
    status === "upcoming" ? t("tx.subs.from", { month: formatMonthText(subscription.startMonth) }) : null,
    subscription.endMonth && status === "ended"
      ? t("tx.subs.endedIn", { month: formatMonthText(subscription.endMonth) })
      : null,
    subscription.endMonth && status !== "ended"
      ? t("tx.subs.until", { month: formatMonthText(subscription.endMonth) })
      : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <ItemRow
      onPress={() => onOpen(subscription)}
      idle={status !== "active"}
      mark={
        <IconDisc colorSlot={colorSlot} size="lg">
          {subscription.icon}
        </IconDisc>
      }
      title={subscription.name}
      badge={<StatusBadge status={status} />}
      meta={schedule}
      value={
        <>
          <Money amount={monthlyPrice(subscription)} currency={subscription.currency} />
          <Unit>{t("common.perMonth")}</Unit>
        </>
      }
    />
  );
};

export default SubscriptionRow;
