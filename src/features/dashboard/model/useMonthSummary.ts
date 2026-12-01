"use client";

import { useStore } from "@/app/hooks";
import { monthlySeries, monthTotals } from "@/features/data/model/finmath";
import { addMonths, daysInMonth, monthOf, todayISO } from "@/shared/lib/date";

import type { MonthFigures } from "./summary";

// The last twelve months, this one up to today and last month to the same day
export const useMonthSummary = () => {
  const { state } = useStore();
  const base = state.settings.baseCurrency;
  const today = todayISO();
  const month = monthOf(today);
  const series = monthlySeries(state.transactions, month, 12, state.settings);
  const current = series.at(-1) ?? { month, income: 0, expense: 0, net: 0 };
  const recorded = state.transactions.filter((tx) => tx.date <= today);
  const soFar: MonthFigures = { month, ...monthTotals(recorded, month, state.settings) };
  // Last month up to the same day, so this month can be held against it
  const lastMonth = addMonths(month, -1);
  const sameDay = `${lastMonth}-${String(Math.min(Number(today.slice(8)), daysInMonth(lastMonth))).padStart(2, "0")}`;
  const before: MonthFigures = {
    month: lastMonth,
    ...monthTotals(
      state.transactions.filter((tx) => tx.date <= sameDay),
      lastMonth,
      state.settings,
    ),
  };
  return { state, base, month, today, series, current, soFar, before };
};
