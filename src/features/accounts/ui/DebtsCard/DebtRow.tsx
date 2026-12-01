"use client";

import type { ReactNode } from "react";

import { useStore } from "@/app/hooks";
import { debtColorSlot } from "@/features/accounts/model/kinds";
import { debtPayoff } from "@/features/data/model/finmath";
import type { Debt } from "@/features/data/model/types";
import { genitiveMonths } from "@/shared/i18n/monthCase";
import { useI18n } from "@/shared/i18n/useI18n";
import { formatMonthText } from "@/shared/lib/date";
import { convert, formatMoney, formatPercent } from "@/shared/lib/money";
import IconDisc from "@/shared/ui/IconDisc/IconDisc";
import ItemRow from "@/shared/ui/ItemRow/ItemRow";

import styles from "./DebtsCard.module.scss";

interface DebtRowProps {
  debt: Debt;
  month: string;
  onEdit: (debt: Debt) => void;
}

// One debt: its kind and rate, what is left, the part paid off and when it ends
const DebtRow = ({ debt, month, onEdit }: DebtRowProps) => {
  const { state } = useStore();
  const { t, tp, intl } = useI18n();
  const { settings } = state;
  const principal = debt.principal ?? 0;
  const paid = Math.max(0, principal - debt.balance);
  const payoff = debtPayoff(debt, month);
  // A short amount in the debt's currency
  const money = (amount: number) => formatMoney(amount, debt.currency, { compact: true });

  // When it is paid off, or that it never is at this payment
  let ends: ReactNode = null;
  if (payoff?.neverPaysOff) ends = <span className={styles.never}>{t("balance.debt.neverPaysOff")}</span>;
  else if (payoff) {
    ends = (
      <>
        {t("balance.debt.clearBy")}{" "}
        <span className={styles.month}>{genitiveMonths(formatMonthText(payoff.finalMonth), intl)}</span>
        {" · "}
        {tp("balance.debt.payments", payoff.months)}
        {payoff.interest > 0.5 && ` · ${t("balance.debt.interestLeft", { amount: money(payoff.interest) })}`}
      </>
    );
  }
  const paidOff =
    principal > 0
      ? `${t("balance.debt.paidOff", {
          paid: money(paid),
          principal: money(principal),
          pct: formatPercent((paid / principal) * 100, 0),
        })}${debt.monthlyPayment ? ` · ${money(debt.monthlyPayment)}${t("common.perMonth")}` : ""}`
      : null;
  return (
    <ItemRow
      onPress={() => onEdit(debt)}
      mark={
        <IconDisc colorSlot={debtColorSlot(debt.kind)} size="lg">
          {debt.icon}
        </IconDisc>
      }
      title={debt.name}
      meta={`${t(`debtKind.${debt.kind}`)}${debt.annualRatePct ? ` · ${t("balance.perYear", { pct: formatPercent(debt.annualRatePct) })}` : ""}`}
      value={`−${formatMoney(debt.balance, debt.currency, { exact: true })}`}
      tone="expense"
      sub={
        debt.currency === settings.baseCurrency
          ? undefined
          : `−${formatMoney(convert(debt.balance, debt.currency, settings.baseCurrency, settings.rates), settings.baseCurrency, { compact: true })}`
      }
      meter={
        principal > 0
          ? { value: paid, max: principal, label: t("balance.debt.paidLabel", { name: debt.name }) }
          : undefined
      }
      detail={
        paidOff || ends ? (
          <>
            {paidOff}
            {paidOff && ends && <br />}
            {ends}
          </>
        ) : undefined
      }
    />
  );
};

export default DebtRow;
